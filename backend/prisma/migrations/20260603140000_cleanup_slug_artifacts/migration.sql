-- Ensure organization slug column and indexes are fully removed (idempotent)
ALTER TABLE "organizations" DROP COLUMN IF EXISTS "slug";
DROP INDEX IF EXISTS "organizations_slug_key";
DROP INDEX IF EXISTS "organizations_slug_idx";
