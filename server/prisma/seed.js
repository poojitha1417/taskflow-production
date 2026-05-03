const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  const hashedPassword = await bcrypt.hash('password123', 8);
  
  const admin = await prisma.user.upsert({
    where: { email: 'admin@taskflow.com' },
    update: {},
    create: {
      email: 'admin@taskflow.com',
      name: 'System Admin',
      password: hashedPassword,
      role: 'ADMIN',
    },
  });

  console.log({ admin });

  // Create a sample project
  const project = await prisma.project.create({
    data: {
      name: 'Sample Project',
      description: 'This is a sample project created during seeding.',
      members: {
        create: {
          userId: admin.id,
        },
      },
      tasks: {
        create: [
          {
            title: 'Initial Setup',
            description: 'Setup the project and environment.',
            status: 'DONE',
            priority: 'HIGH',
            assigneeId: admin.id,
          },
          {
            title: 'Invite Team Members',
            description: 'Add team members to the project.',
            status: 'IN_PROGRESS',
            priority: 'MEDIUM',
            assigneeId: admin.id,
          },
        ],
      },
    },
  });

  console.log({ project });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
