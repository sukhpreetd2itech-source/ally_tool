import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const PERMISSIONS = [
  { key: 'org:create', description: 'Create new organizations' },
  { key: 'org:read', description: 'View organization details' },
  { key: 'org:update', description: 'Update organization settings' },
  { key: 'user:invite', description: 'Invite users to organization' },
  { key: 'user:read', description: 'View organization members' },
  { key: 'user:remove', description: 'Remove members from organization' },
  { key: 'role:manage', description: 'Manage roles and permissions' },
  { key: 'vault:read', description: 'Read vault items' },
  { key: 'vault:create', description: 'Create vault items' },
  { key: 'vault:update', description: 'Update vault items' },
  { key: 'vault:delete', description: 'Delete vault items' },
];

const OWNER_PERMISSIONS = PERMISSIONS.map((p) => p.key);

const MEMBER_PERMISSIONS = [
  'org:read',
  'user:read',
  'vault:read',
  'vault:create',
  'vault:update',
];

async function main() {
  for (const perm of PERMISSIONS) {
    await prisma.permission.upsert({
      where: { key: perm.key },
      update: { description: perm.description },
      create: perm,
    });
  }

  console.log(`Seeded ${PERMISSIONS.length} permissions`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

export { OWNER_PERMISSIONS, MEMBER_PERMISSIONS };
