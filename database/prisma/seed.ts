// @ts-nocheck
import { PrismaClient, UserStatus, CompanyRole } from '@prisma/client';
import bcrypt from 'bcryptjs';
import 'dotenv/config';

// نقوم بتعريف الكائن مع الرابط مباشرة لتجنب أي مشاكل في ملف الـ Config
const prisma = new PrismaClient({
  datasourceUrl: process.env.DATABASE_URL,
});

async function main() {
  console.log('--- Start Seeding ---');

  // تنظيف البيانات السابقة لضمان عدم حدوث تكرار
  await prisma.companyUser.deleteMany({});
  await prisma.user.deleteMany({});
  await prisma.account.deleteMany({});
  await prisma.company.deleteMany({});

  const hashedPassword = await bcrypt.hash('password123', 10);

  // إنشاء الشركة
  const company = await prisma.company.create({
    data: {
      name: "Tulips Tech Business",
      address: "Amman, Jordan",
      currencyCode: "USD",
      createdById: 1,
    }
  });

  // إنشاء المستخدم المدير وربطه بالشركة
  const user = await prisma.user.create({
    data: {
      email: "admin@tulips.com",
      passwordHash: hashedPassword,
      fullName: "Super Admin",
      isSuperAdmin: true,
      status: UserStatus.ACTIVE,
      companies: {
        create: {
          companyId: company.id,
          role: CompanyRole.COMPANY_ADMIN
        }
      }
    }
  });

  console.log(`✔ Admin created: admin@tulips.com`);
  console.log(`✔ Company ID: ${company.id}`);
  console.log('--- Seeding Finished Successfully ---');
}

main()
  .catch((e) => {
    console.error('Error during seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });