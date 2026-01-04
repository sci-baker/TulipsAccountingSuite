import { PrismaClient } from '@prisma/client';
import { prisma } from '../config/db'; 

export class SettingsService {
    /**
     * <summary>Gets or creates company settings.</summary>
     */
    static getCompanySettings = async (companyId: number) => {
        let settings = await prisma.companySettings.findUnique({
            where: { companyId },
        });

        if (!settings) {
            // Create default settings if they don't exist
            settings = await prisma.companySettings.create({
                data: { companyId },
            });
        }

        return settings;
    };

    /**
     * <summary>Updates company settings.</summary>
     */
    static updateCompanySettings = async (
        companyId: number,
        data: {
            arAccountId?: number | null;
            apAccountId?: number | null;
            inventoryAccountId?: number | null;
            revenueAccountId?: number | null;
            cogsAccountId?: number | null;
        }
    ) => {
        // Verify company exists
        const company = await prisma.company.findUnique({
            where: { id: companyId },
        });

        if (!company) {
            throw new Error('Company not found');
        }

        // Verify accounts exist if provided
        if (data.arAccountId) {
            const account = await prisma.account.findFirst({
                where: { id: data.arAccountId, companyId },
            });
            if (!account) throw new Error('AR Account not found');
        }

        if (data.apAccountId) {
            const account = await prisma.account.findFirst({
                where: { id: data.apAccountId, companyId },
            });
            if (!account) throw new Error('AP Account not found');
        }

        if (data.inventoryAccountId) {
            const account = await prisma.account.findFirst({
                where: { id: data.inventoryAccountId, companyId },
            });
            if (!account) throw new Error('Inventory Account not found');
        }

        if (data.revenueAccountId) {
            const account = await prisma.account.findFirst({
                where: { id: data.revenueAccountId, companyId },
            });
            if (!account) throw new Error('Revenue Account not found');
        }

        if (data.cogsAccountId) {
            const account = await prisma.account.findFirst({
                where: { id: data.cogsAccountId, companyId },
            });
            if (!account) throw new Error('COGS Account not found');
        }

        // Update or create settings
        return await prisma.companySettings.upsert({
            where: { companyId },
            update: data,
            create: {
                companyId,
                ...data,
            },
        });
    };
}

