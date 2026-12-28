BEGIN;

CREATE EXTENSION IF NOT EXISTS pgtap WITH SCHEMA extensions;

SET LOCAL search_path = public, extensions;

SELECT plan(10);

-- Test table existence
SELECT has_table(
    'public', 'categories', 'Categories table exists'
);

SELECT has_table(
    'public', 'crop_types', 'Crop types table exists'
);

-- Test reference data
SELECT is(
    (SELECT COUNT(*) FROM public.categories),
    4::bigint,
    'Exactly four categories exist'
);

SELECT is(
    (SELECT COUNT(*) FROM public.crop_types),
    13::bigint,
    'Exactly thirteen crop types exist'
);

-- Test row-level security
SELECT ok(
    (SELECT relrowsecurity
     FROM pg_class
     WHERE oid = 'public.categories'::regclass),
    'Categories has RLS enabled'
);

SELECT ok(
    (SELECT relrowsecurity
     FROM pg_class
     WHERE oid = 'public.crop_types'::regclass),
    'Crop types has RLS enabled'
);

-- Test anonymous access
SELECT ok(
    NOT has_table_privilege('anon', 'public.categories', 'SELECT'),
    'Anonymous users cannot read categories directly'
);

SELECT ok(
    NOT has_table_privilege('anon', 'public.crop_types', 'SELECT'),
    'Anonymous users cannot read crop types directly'
);

-- Test authenticated access
SELECT ok(
    NOT has_table_privilege('authenticated', 'public.categories', 'SELECT'),
    'Authenticated users cannot read categories directly'
);

SELECT ok(
    NOT has_table_privilege('authenticated', 'public.crop_types', 'SELECT'),
    'Authenticated users cannot read crop types directly'
);

SELECT * FROM finish();

ROLLBACK;