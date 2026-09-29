\set ON_ERROR_STOP on
begin;
set local role service_role;
do $$
declare i integer; p jsonb; result jsonb; rejected boolean := false;
begin
 for i in 1..60 loop
 p := jsonb_build_object('id','scale-'||lpad(i::text,3,'0'),'title','Scale '||lpad(i::text,3,'0'),'description','Test','category','Test','price',i*100,'stock',10,'published',i<>60,'image','','revision',0);
 perform public.commerce_save_product(p);
 end loop;
 result := public.commerce_product_page('{"page":2,"q":"Scale","sort":"price-asc"}',true);
 if jsonb_array_length(result->'items') <> 24 or (result->>'total')::int <> 59 or (result->'items'->0->>'price')::int <> 2500 then raise exception 'Pagination or sorting failed'; end if;
 result := public.commerce_product_page('{"page":1,"status":"draft","q":"Scale"}',false);
 if (result->>'total')::int <> 1 then raise exception 'Draft filter failed'; end if;
 begin
 perform public.commerce_publish('[{"id":"scale-001","revision":1},{"id":"scale-002","revision":99}]',false);
 exception when raise_exception then rejected := true;
 end;
 if not rejected or not (select (data->>'published')::boolean from public.commerce_products where id='scale-001') then raise exception 'Bulk conflict did not roll back'; end if;
 perform public.commerce_publish('[{"id":"scale-001","revision":1},{"id":"scale-002","revision":1}]',false);
 if (select (data->>'published')::boolean from public.commerce_products where id='scale-001') then raise exception 'Bulk publish failed'; end if;
end $$;
reset role;
do $$ begin
 if has_function_privilege('anon','public.commerce_product_page(jsonb,boolean)','execute') or has_function_privilege('authenticated','public.commerce_order_page(jsonb)','execute') then raise exception 'Server RPC exposed'; end if;
end $$;
rollback;
