// @ts-nocheck
import { PrismaClient, UserStatus, CompanyRole } from '@prisma/client';
import bcrypt from 'bcryptjs';
import { Pool } from 'pg';
import { PrismaPg } from '@prisma/adapter-pg';
import 'dotenv/config';

// استخدام نفس الإعداد الموجود في server/src/config/db.ts
const connectionString = process.env.DATABASE_URL;
const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('--- Start Seeding ---');

  // تنظيف البيانات السابقة بالترتيب الصحيح (من الأطفال إلى الآباء)
  await prisma.journalEntryLine.deleteMany({});
  await prisma.journalEntry.deleteMany({});
  await prisma.salesInvoiceLine.deleteMany({});
  await prisma.salesInvoice.deleteMany({});
  await prisma.purchaseBillLine.deleteMany({});
  await prisma.purchaseBill.deleteMany({});
  await prisma.inventoryMovement.deleteMany({});
  await prisma.product.deleteMany({});
  await prisma.productCategory.deleteMany({});
  await prisma.party.deleteMany({});
  await prisma.documentSequence.deleteMany({});
  await prisma.companySettings.deleteMany({});
  await prisma.account.deleteMany({});
  await prisma.companyUser.deleteMany({});
  await prisma.user.deleteMany({});
  await prisma.company.deleteMany({});

  console.log('✓ Old data cleaned');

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
      role: 'SUPER_ADMIN', // تعيين الـ role بشكل صريح
      isSuperAdmin: true,
      mustChangePassword: false, // السوبر أدمن الأول لا يحتاج تغيير باسورد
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
  console.log(`✔ Password: password123`);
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