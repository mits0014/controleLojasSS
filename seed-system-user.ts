import { prisma } from "./app/api/infra/prisma";

async function main() {
  console.log(process.env.DATABASE_URL);
  console.log('Upserting system-user...');
  const user = await prisma.analyst.upsert({
    where: { email: 'system@example.com' },
    update: {},
    create: {
      name: 'System User',
      password: 'system-password', 
      email: 'system@example.com',
      role: 'ADMIN',
    },
  });
  console.log('System user seeded successfully:', user.id);
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
