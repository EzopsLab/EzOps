-- Migration: convert integer epoch `created_at` to timestamptz `created_at`
-- Postgres-specific SQL. Run this against your database.

BEGIN;

ALTER TABLE "Device" ADD COLUMN created_at_ts TIMESTAMPTZ;

-- convert epoch seconds (integer) to timestamp with time zone
UPDATE "Device" SET created_at_ts = to_timestamp(created_at);

ALTER TABLE "Device" DROP COLUMN created_at;
ALTER TABLE "Device" RENAME COLUMN created_at_ts TO created_at;

-- Add DEFAULT constraint for new rows
ALTER TABLE "Device" ALTER COLUMN created_at SET DEFAULT NOW();

-- Ensure NOT NULL constraint
ALTER TABLE "Device" ALTER COLUMN created_at SET NOT NULL;

COMMIT;
