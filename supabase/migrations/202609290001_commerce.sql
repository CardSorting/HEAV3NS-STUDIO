-- Run once in the Supabase SQL editor or with `supabase db push`.
-- Server-only access. Browser clients receive data through the authenticated Next API.
create table public.commerce_products (
  id text primary key,
  data jsonb not null,
  check ((data->>'stock')::integer >= 0),
  check ((data->>'price')::integer >= 0)
);
create table public.commerce_orders (
  id uuid primary key,
  checkout_id uuid not null unique,
  data jsonb not null
);
create table public.commerce_content (id boolean primary key default true check(id), data jsonb not null);
insert into public.commerce_content values (true, '{"title":"Artifacts in circulation.","body":"Objects, editions, and instruments from the HEAV3NS experimental media lab.","revision":1}');
alter table public.commerce_products enable row level security;
alter table public.commerce_orders enable row level security;
alter table public.commerce_content enable row level security;
revoke all on public.commerce_products, public.commerce_orders, public.commerce_content from anon, authenticated;
grant all on public.commerce_products, public.commerce_orders, public.commerce_content to service_role;

create function public.commerce_snapshot() returns jsonb language sql security invoker set search_path = '' as $$
  select jsonb_build_object(
    'products', coalesce((select jsonb_agg(data order by id) from public.commerce_products), '[]'::jsonb),
    'orders', coalesce((select jsonb_agg(data order by data->>'createdAt' desc) from public.commerce_orders), '[]'::jsonb),
    'content', (select data from public.commerce_content where id = true));
$$;

-- The transaction lock serializes inventory adjustments, content edits, and checkout.
-- This deliberately favors correctness for a small lab catalog over write throughput.
create function public.commerce_save_product(p jsonb) returns jsonb language plpgsql security invoker set search_path = '' as $$
declare old jsonb;
begin
  perform pg_advisory_xact_lock(734391028);
  select data into old from public.commerce_products where id = p->>'id';
  if coalesce((old->>'revision')::integer, 0) <> (p->>'revision')::integer then
    raise exception 'This product changed. Reload before saving.';
  end if;
  if p->>'id' !~ '^[a-z0-9-]{1,80}$' or length(p->>'title') not between 1 and 120
    or (p->>'price')::integer not between 0 and 10000000 or (p->>'stock')::integer not between 0 and 1000000 then
    raise exception 'Invalid product.';
  end if;
  p := jsonb_set(p, '{revision}', to_jsonb((p->>'revision')::integer + 1));
  insert into public.commerce_products values (p->>'id', p) on conflict (id) do update set data = excluded.data;
  return p;
end $$;
create function public.commerce_save_content(c jsonb) returns jsonb language plpgsql security invoker set search_path = '' as $$
begin
  perform pg_advisory_xact_lock(734391028);
  if (select (data->>'revision')::integer from public.commerce_content where id) <> (c->>'revision')::integer then
    raise exception 'Content changed. Reload before saving.';
  end if;
  update public.commerce_content set data = jsonb_set(c, '{revision}', to_jsonb((c->>'revision')::integer + 1)) where id;
  return c;
end $$;
create function public.commerce_checkout(c jsonb) returns jsonb language plpgsql security invoker set search_path = '' as $$
declare existing jsonb; item jsonb; product jsonb; items jsonb := '[]'::jsonb; total bigint := 0; quantity integer; result jsonb; order_id uuid := gen_random_uuid();
begin
  perform pg_advisory_xact_lock(734391028);
  select data into existing from public.commerce_orders where checkout_id = (c->>'id')::uuid;
  if existing is not null then return existing; end if;
  if jsonb_typeof(c->'items') <> 'array' or jsonb_array_length(c->'items') not between 1 and 50 then raise exception 'Invalid cart.'; end if;
  if (select count(*) <> count(distinct value->>'productId') from jsonb_array_elements(c->'items')) then raise exception 'Duplicate cart items.'; end if;
  for item in select value from jsonb_array_elements(c->'items') loop
    quantity := (item->>'quantity')::integer;
    if quantity is null or quantity not between 1 and 99 then raise exception 'Invalid quantity.'; end if;
    select data into product from public.commerce_products where id = item->>'productId' for update;
    if product is null or not (product->>'published')::boolean or (product->>'stock')::integer < quantity then
      raise exception 'An item is unavailable or has insufficient stock. Review your cart.';
    end if;
    total := total + (product->>'price')::bigint * quantity;
    items := items || jsonb_build_array(item || jsonb_build_object('title', product->>'title', 'price', (product->>'price')::integer));
    update public.commerce_products set data = jsonb_set(jsonb_set(data, '{stock}', to_jsonb((data->>'stock')::integer - quantity)), '{revision}', to_jsonb((data->>'revision')::integer + 1)) where id = item->>'productId';
  end loop;
  if total <> (c->>'expectedTotal')::bigint then raise exception 'Prices changed. Review your cart and submit again.'; end if;
  result := jsonb_build_object('id', order_id, 'checkoutId', c->>'id', 'email', c->>'email', 'name', c->>'name', 'address', c->>'address', 'items', items, 'total', total, 'status', 'awaiting_payment', 'createdAt', now());
  insert into public.commerce_orders values(order_id, (c->>'id')::uuid, result);
  return result;
end $$;
create function public.commerce_transition(order_id uuid, next_status text) returns jsonb language plpgsql security invoker set search_path = '' as $$
declare o jsonb; item jsonb;
begin
  perform pg_advisory_xact_lock(734391028);
  select data into o from public.commerce_orders where id = order_id for update;
  if o is null then raise exception 'Order not found.'; end if;
  if next_status not in ('fulfilled', 'cancelled') then raise exception 'Invalid order status.'; end if;
  if o->>'status' = next_status then return o; end if;
  if o->>'status' <> 'awaiting_payment' then raise exception 'This order has already been closed.'; end if;
  if next_status = 'cancelled' then
    for item in select value from jsonb_array_elements(o->'items') loop
      update public.commerce_products set data = jsonb_set(jsonb_set(data, '{stock}', to_jsonb((data->>'stock')::integer + (item->>'quantity')::integer)), '{revision}', to_jsonb((data->>'revision')::integer + 1)) where id = item->>'productId';
    end loop;
  end if;
  o := jsonb_set(o, '{status}', to_jsonb(next_status));
  update public.commerce_orders set data = o where id = order_id;
  return o;
end $$;
revoke all on function public.commerce_snapshot(), public.commerce_save_product(jsonb), public.commerce_save_content(jsonb), public.commerce_checkout(jsonb), public.commerce_transition(uuid,text) from public, anon, authenticated;
grant execute on function public.commerce_snapshot(), public.commerce_save_product(jsonb), public.commerce_save_content(jsonb), public.commerce_checkout(jsonb), public.commerce_transition(uuid,text) to service_role;
