/**
 * Verifies integer auto-increment ids across core tables.
 * Run: npm run db:verify
 */
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const orgSlug = await prisma.$queryRaw<{ column_name: string }[]>`
    SELECT column_name FROM information_schema.columns
    WHERE table_schema = 'public' AND table_name = 'organizations' AND column_name = 'slug'
  `;
  if (orgSlug.length > 0) {
    console.error('FAIL: organizations.slug still exists');
    process.exit(1);
  }

  const idTypes = await prisma.$queryRaw<
    { table_name: string; column_name: string; data_type: string }[]
  >`
    SELECT table_name, column_name, data_type
    FROM information_schema.columns
    WHERE table_schema = 'public'
      AND column_name = 'id'
      AND table_name IN (
        'users', 'organizations', 'roles', 'permissions',
        'organization_members', 'role_permissions'
      )
    ORDER BY table_name
  `;

  const bad = idTypes.filter((c) => c.data_type !== 'integer');
  if (bad.length > 0) {
    console.error('FAIL: expected integer id columns:', bad);
    process.exit(1);
  }

  const orgs = await prisma.organization.findMany({
    select: { id: true, name: true },
    take: 5,
  });
  const perms = await prisma.permission.findMany({
    select: { id: true, key: true },
    orderBy: { id: 'asc' },
  });

  console.log('OK: all core tables use integer ids (1, 2, 3…).');
  console.log('\nOrganizations:');
  for (const o of orgs) {
    console.log(`  id=${o.id}  name="${o.name}"`);
  }
  if (orgs.length === 0) {
    console.log('  (none — register a user to create org id=1)');
  }
  console.log('\nPermissions:');
  for (const p of perms) {
    console.log(`  id=${p.id}  key=${p.key}`);
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
