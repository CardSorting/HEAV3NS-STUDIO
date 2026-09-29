-- Run against an isolated database AFTER the migration. Rolls all fixtures back.
\set ON_ERROR_STOP on
begin;
set local role service_role;
do $$
declare p jsonb; c jsonb; o jsonb; again jsonb; rejected boolean := false; q integer;
begin
 p := '{"id":"test-artifact","title":"Test artifact","description":"Test","category":"Tests","price":1200,"stock":1,"published":true,"image":"","revision":0}';
 perform public.commerce_save_product(p);
 c := jsonb_build_object('id', gen_random_uuid(), 'email','test@example.com','name','Test','address','123 Test St','expectedTotal',1200,'items','[{"productId":"test-artifact","quantity":1}]'::jsonb);
 o := public.commerce_checkout(c); again := public.commerce_checkout(c);
 if o->>'id' <> again->>'id' then raise exception 'Duplicate order on retry'; end if;
 begin perform public.commerce_checkout(jsonb_set(c,'{id}',to_jsonb(gen_random_uuid()))); exception when raise_exception then rejected := true; end;
 if not rejected then raise exception 'Oversell permitted'; end if;
 perform public.commerce_transition((o->>'id')::uuid,'cancelled');
 perform public.commerce_transition((o->>'id')::uuid,'cancelled');
 select (data->>'stock')::integer into q from public.commerce_products where id='test-artifact';
 if q <> 1 then raise exception 'Cancel did not restock exactly once'; end if;
 rejected := false;
 begin perform public.commerce_save_product(p); exception when raise_exception then rejected := true; end;
 if not rejected then raise exception 'Stale write permitted'; end if;
 rejected := false;
 begin perform public.commerce_checkout(jsonb_set(jsonb_set(c,'{id}',to_jsonb(gen_random_uuid())),'{expectedTotal}','1')); exception when raise_exception then rejected := true; end;
 if not rejected then raise exception 'Price mismatch permitted'; end if;
 select (data->>'stock')::integer into q from public.commerce_products where id='test-artifact';
 if q <> 1 then raise exception 'Failed checkout did not roll back'; end if;
end $$;
reset role;
do $$ begin
 if has_function_privilege('anon','public.commerce_checkout(jsonb)','execute') or has_function_privilege('authenticated','public.commerce_snapshot()','execute') then raise exception 'Untrusted role can execute server RPC'; end if;
 if has_table_privilege('anon','public.commerce_orders','select') then raise exception 'Orders exposed'; end if;
end $$;
rollback;
