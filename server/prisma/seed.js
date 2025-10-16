// prisma/seed.js
const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcrypt');

const prisma = new PrismaClient();

async function main() {
  // Check if a MASTER_ADMIN already exists (idempotent)
  const existingMaster = await prisma.user.findFirst({
    where: { role: 'MASTER_ADMIN' }
  });

  if (existingMaster) {
    console.log('✅ Master Admin already exists. Skipping...');
    return;
  }

  // Generate a strong password (CHANGE THIS before production!)
  const masterPassword = process.env.MASTER_ADMIN_PASSWORD || 'SecureMasterPass123!';

  const hashedPassword = await bcrypt.hash(masterPassword, 12);

  // Create the Master Admin ✅ FIXED: single brace
  const masterAdmin = await prisma.user.create({
    data: {  // ← Add 'data:' wrapper (required by Prisma Client)
      email: 'master@algon.ng',
      password: hashedPassword,
      firstName: 'Master',
      lastName: 'Administrator',
      role: 'MASTER_ADMIN'
    }
  });

  console.log('✅ Master Admin created successfully!');
  console.log('📧 Email:', masterAdmin.email);
  console.log('🔒 Password:', masterPassword); // Only shown for initial setup
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });