-- Drop slug column; relationships use organization id (uuid) only
ALTER TABLE "organizations" DROP COLUMN IF EXISTS "slug";

-- Add org:create permission for existing deployments
INSERT INTO "permissions" ("id", "key", "description", "created_at", "updated_at")
VALUES (gen_random_uuid(), 'org:create', 'Create new organizations', NOW(), NOW())
ON CONFLICT ("key") DO NOTHING;

INSERT INTO "role_permissions" ("id", "role_id", "permission_id", "created_at")
SELECT gen_random_uuid(), r.id, p.id, NOW()
FROM "roles" r
CROSS JOIN "permissions" p
WHERE r.name = 'Owner' AND r.is_system = true AND p.key = 'org:create'
ON CONFLICT ("role_id", "permission_id") DO NOTHING;
