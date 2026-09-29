-- Replace the global commerce write lock with ordered product locks.
-- Checkout idempotency remains serialized per checkout ID.
-- Existing server-only function grants are preserved by CREATE OR REPLACE.

create or replace function public.commerce_save_product(p jsonb) returns jsonb language plpgsql security invoker set search_path = '' as $$
declare old jsonb;
begin
  perform pg_advisory_xact_lock(hashtextextended('commerce-product:' || (p->>'id'),0));
  select data into old from public.commerce_products where id = p->>'id' for update;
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

create or replace function public.commerce_checkout(c jsonb) returns jsonb language plpgsql security invoker set search_path = '' as $$
declare existing jsonb; item jsonb; product jsonb; items jsonb := '[]'::jsonb; total bigint := 0; quantity integer; result jsonb; order_id uuid := gen_random_uuid();
begin
  perform pg_advisory_xact_lock(hashtextextended('commerce-checkout:' || (c->>'id'),0));
  select data into existing from public.commerce_orders where checkout_id = (c->>'id')::uuid;
  if existing is not null then return existing; end if;
  if jsonb_typeof(c->'items') <> 'array' or jsonb_array_length(c->'items') not between 1 and 50 then raise exception 'Invalid cart.'; end if;
  if (select count(*) <> count(distinct value->>'productId') from jsonb_array_elements(c->'items')) then raise exception 'Duplicate cart items.'; end if;
  -- Lock the full product set in a stable order, allowing disjoint orders to proceed concurrently.
  perform id from public.commerce_products where id in (select value->>'productId' from jsonb_array_elements(c->'items')) order by id for update;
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

create or replace function public.commerce_transition(order_id uuid, next_status text) returns jsonb language plpgsql security invoker set search_path = '' as $$
declare o jsonb; item jsonb;
begin
  select data into o from public.commerce_orders where id = order_id for update;
  if o is null then raise exception 'Order not found.'; end if;
  if next_status not in ('fulfilled', 'cancelled') then raise exception 'Invalid order status.'; end if;
  if o->>'status' = next_status then return o; end if;
  if o->>'status' <> 'awaiting_payment' then raise exception 'This order has already been closed.'; end if;
  if next_status = 'cancelled' then
    perform id from public.commerce_products where id in (select value->>'productId' from jsonb_array_elements(o->'items')) order by id for update;
    for item in select value from jsonb_array_elements(o->'items') loop
      update public.commerce_products set data = jsonb_set(jsonb_set(data, '{stock}', to_jsonb((data->>'stock')::integer + (item->>'quantity')::integer)), '{revision}', to_jsonb((data->>'revision')::integer + 1)) where id = item->>'productId';
    end loop;
  end if;
  o := jsonb_set(o, '{status}', to_jsonb(next_status));
  update public.commerce_orders set data = o where id = order_id;
  return o;
end $$;

create or replace function public.commerce_publish(selection jsonb, published boolean) returns jsonb language plpgsql security invoker set search_path = '' as $$
declare item jsonb; p jsonb;
begin
 if jsonb_typeof(selection) <> 'array' or jsonb_array_length(selection) not between 1 and 24 or published is null then raise exception 'Select between 1 and 24 products.'; end if;
 if (select count(*) <> count(distinct value->>'id') from jsonb_array_elements(selection)) then raise exception 'Duplicate selection.'; end if;
 perform id from public.commerce_products where id in (select value->>'id' from jsonb_array_elements(selection)) order by id for update;
 for item in select value from jsonb_array_elements(selection) loop
  select data into p from public.commerce_products where id = item->>'id' for update;
  if p is null or item->>'revision' is null or (p->>'revision')::integer <> (item->>'revision')::integer then raise exception 'A selected product changed. Refresh the list before trying again.'; end if;
  update public.commerce_products set data = jsonb_set(jsonb_set(data,'{published}',to_jsonb(published)),'{revision}',to_jsonb((data->>'revision')::integer + 1)) where id = item->>'id';
 end loop;
 return jsonb_build_object('updated',jsonb_array_length(selection));
end $$;
