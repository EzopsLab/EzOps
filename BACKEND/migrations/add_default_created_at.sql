-- Add DEFAULT constraint to existing created_at column
BEGIN;

-- First, fill any NULL values with current timestamp
UPDATE "Device" SET created_at = NOW() WHERE created_at IS NULL;

-- Now add DEFAULT constraint
ALTER TABLE "Device" ALTER COLUMN created_at SET DEFAULT NOW();

-- Add NOT NULL constraint
ALTER TABLE "Device" ALTER COLUMN created_at SET NOT NULL;

COMMIT;
