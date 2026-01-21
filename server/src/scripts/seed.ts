// seed script using server's prisma client
import { PrismaClient, UserStatus, CompanyRole } from '@prisma/client';
import bcrypt from 'bcryptjs';
import { Pool } from 'pg';
import { PrismaPg } from '@prisma/adapter-pg';
import 'dotenv/config';

// استخدام نفس الإعداد الموجود في server/src/config/db.ts
const connectionString = process.env.DATABASE_URL;
const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);

// استيراد الـ PrismaClient من السيرفر مباشرة
const prisma = new PrismaClient({ adapter });

async function main() {
    console.log('--- Start Seeding ---');

    // تنظيف البيانات السابقة بالترتيب الصحيح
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
            role: 'SUPER_ADMIN',
            isSuperAdmin: true,
            mustChangePassword: false, // السوبر أدمن لا يحتاج تغيير
            status: UserStatus.ACTIVE,
            companies: {
                create: {
                    companyId: company.id,
                    role: CompanyRole.COMPANY_ADMIN
                }
            }
        }
    });

    console.log(`\n✅ Seeding Complete!`);
    console.log(`📧 Email: admin@tulips.com`);
    console.log(`🔑 Password: password123`);
    console.log(`🏢 Company: ${company.name}`);
    console.log(`👤 Role: SUPER_ADMIN\n`);
}

main()
    .catch((e) => {
        console.error('❌ Error during seeding:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
