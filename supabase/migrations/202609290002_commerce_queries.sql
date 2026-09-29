-- Bounded read models. Public shopping never loads the private order history.
create index commerce_products_title_idx on public.commerce_products ((data->>'title'), id);
create index commerce_products_published_idx on public.commerce_products (((data->>'published')::boolean), id);
create index commerce_orders_created_idx on public.commerce_orders ((data->>'createdAt') desc, id);
create index commerce_orders_status_idx on public.commerce_orders ((data->>'status'), (data->>'createdAt') desc);

create function public.commerce_product_page(filters jsonb, public_only boolean default true) returns jsonb
language sql stable security invoker set search_path = '' as $$
with visible as (
 select id,data from public.commerce_products where not public_only or (data->>'published')::boolean
), filtered as (
 select * from visible where
 (coalesce(filters->>'q','') = '' or strpos(lower(concat(data->>'title',' ',data->>'description',' ',id)),lower(filters->>'q')) > 0)
 and (coalesce(filters->>'category','') = '' or data->>'category' = filters->>'category')
 and (coalesce(filters->>'status','all') = 'all'
   or filters->>'status' = 'published' and (data->>'published')::boolean
   or filters->>'status' = 'draft' and not (data->>'published')::boolean
   or filters->>'status' = 'low' and (data->>'stock')::integer < 5
   or filters->>'status' = 'available' and (data->>'stock')::integer > 0)
), paged as (
 select * from filtered order by
 case when filters->>'sort' = 'price-asc' then (data->>'price')::integer end asc,
 case when filters->>'sort' = 'price-desc' then (data->>'price')::integer end desc,
 case when filters->>'sort' = 'stock' then (data->>'stock')::integer end asc,
 case when coalesce(filters->>'sort','title') not in ('price-asc','price-desc','stock') then data->>'title' end asc, id
 limit 24 offset ((greatest(1,least(100000,coalesce((filters->>'page')::integer,1))) - 1) * 24)
)
select jsonb_build_object('items',coalesce((select jsonb_agg(data) from paged),'[]'::jsonb),
 'total',(select count(*) from filtered),'page',greatest(1,least(100000,coalesce((filters->>'page')::integer,1))),'pageSize',24,
 'categories',coalesce((select jsonb_agg(category order by category) from (select distinct data->>'category' category from visible) c),'[]'::jsonb));
$$;
create function public.commerce_order_page(filters jsonb) returns jsonb language sql stable security invoker set search_path = '' as $$
with filtered as (
 select id,data from public.commerce_orders where
 (coalesce(filters->>'q','') = '' or strpos(lower(concat(id,' ',data->>'email',' ',data->>'name')),lower(filters->>'q')) > 0)
 and (coalesce(filters->>'status','all') = 'all' or data->>'status' = filters->>'status')
), paged as (
 select data from filtered order by data->>'createdAt' desc,id desc limit 24
 offset ((greatest(1,least(100000,coalesce((filters->>'page')::integer,1))) - 1) * 24)
)
select jsonb_build_object('items',coalesce((select jsonb_agg(data) from paged),'[]'::jsonb),'total',(select count(*) from filtered),
'page',greatest(1,least(100000,coalesce((filters->>'page')::integer,1))),'pageSize',24);
$$;
create function public.commerce_products_by_ids(ids text[]) returns jsonb language sql stable security invoker set search_path = '' as $$
 select coalesce(jsonb_agg(data),'[]'::jsonb) from public.commerce_products where id = any(ids[1:50]);
$$;
create function public.commerce_order(order_id uuid) returns jsonb language sql stable security invoker set search_path = '' as $$
 select data from public.commerce_orders where id = order_id;
$$;
create function public.commerce_get_content() returns jsonb language sql stable security invoker set search_path = '' as $$
 select data from public.commerce_content where id;
$$;
create function public.commerce_publish(selection jsonb, published boolean) returns jsonb language plpgsql security invoker set search_path = '' as $$
declare item jsonb; p jsonb;
begin
 perform pg_advisory_xact_lock(734391028);
 if jsonb_typeof(selection) <> 'array' or jsonb_array_length(selection) not between 1 and 24 or published is null then raise exception 'Select between 1 and 24 products.'; end if;
 if (select count(*) <> count(distinct value->>'id') from jsonb_array_elements(selection)) then raise exception 'Duplicate selection.'; end if;
 for item in select value from jsonb_array_elements(selection) loop
  select data into p from public.commerce_products where id = item->>'id' for update;
  if p is null or item->>'revision' is null or (p->>'revision')::integer <> (item->>'revision')::integer then raise exception 'A selected product changed. Refresh the list before trying again.'; end if;
  update public.commerce_products set data = jsonb_set(jsonb_set(data,'{published}',to_jsonb(published)),'{revision}',to_jsonb((data->>'revision')::integer + 1)) where id = item->>'id';
 end loop;
 return jsonb_build_object('updated',jsonb_array_length(selection));
end $$;
revoke all on function public.commerce_product_page(jsonb,boolean), public.commerce_order_page(jsonb), public.commerce_products_by_ids(text[]), public.commerce_order(uuid), public.commerce_get_content(), public.commerce_publish(jsonb,boolean) from public,anon,authenticated;
grant execute on function public.commerce_product_page(jsonb,boolean), public.commerce_order_page(jsonb), public.commerce_products_by_ids(text[]), public.commerce_order(uuid), public.commerce_get_content(), public.commerce_publish(jsonb,boolean) to service_role;
