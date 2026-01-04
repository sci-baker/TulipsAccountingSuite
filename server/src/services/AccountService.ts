import { PrismaClient } from '@prisma/client';
//const prisma = new PrismaClient();
import { prisma } from '../config/db'; 

export class AccountService {
    /**
     * <summary>Creates a new account in the Chart of Accounts.</summary>
     */
    static createAccount = async (name: string, type: string, code: string, companyId: number) => {
        return await prisma.account.create({
            data: {
                name,
                type,
                code,
                companyId,
            },
        });
    };

    /**
     * <summary>Retrieves all accounts for a company.</summary>
     */
    static getAccounts = async (companyId: number) => {
        return await prisma.account.findMany({
            where: { companyId },
            orderBy: { code: 'asc' }
        });
    };

    /**
     * <summary>Creates a journal entry with its lines. Validates balance.</summary>
     */
    static createJournalEntry = async (companyId: number, entryData: any) => {
        const { entryNo, entryDate, description, lines } = entryData;

        // 1. التحقق من توازن القيد
        const totalDebit = lines.reduce((sum: number, l: any) => sum + Number(l.debitAmount || 0), 0);
        const totalCredit = lines.reduce((sum: number, l: any) => sum + Number(l.creditAmount || 0), 0);

        if (Math.abs(totalDebit - totalCredit) > 0.0001) {
            throw new Error('Journal entry is not balanced.');
        }

        // 2. إنشاء القيد مع الأسطر (استخدام اسم lines كما في السكيما)
        return await prisma.journalEntry.create({
            data: {
                companyId,
                entryNo, // حقل إلزامي في السكيما
                entryDate: new Date(entryDate),
                description,
                status: 'POSTED',
                lines: {
                    create: lines.map((line: any, index: number) => ({
                        companyId,
                        lineNo: index + 1, // حقل إلزامي في السكيما
                        accountId: line.accountId,
                        debitAmount: line.debitAmount,
                        creditAmount: line.creditAmount,
                        description: line.description
                    }))
                }
            },
            include: { lines: true } // تم التغيير من journalLines إلى lines
        });
    };

    /**
     * <summary>Retrieves journal entries with their lines.</summary>
     */
    static getJournalEntries = async (companyId: number) => {
        return await prisma.journalEntry.findMany({
            where: { companyId },
            include: { lines: true }, // تم التغيير لتطابق السكيما
            orderBy: { entryDate: 'desc' }
        });
    };

    /**
     * <summary>Retrieves an account by ID for a specific company.</summary>
     */
    static getAccountById = async (id: number, companyId: number) => {
        return await prisma.account.findFirst({
            where: { 
                id,
                companyId 
            },
        });
    };

    /**
     * <summary>Updates an account.</summary>
     */
    static updateAccount = async (id: number, companyId: number, data: any) => {
        // Verify account belongs to company
        const account = await prisma.account.findFirst({
            where: { id, companyId }
        });
        
        if (!account) {
            throw new Error('Account not found');
        }

        return await prisma.account.update({
            where: { id },
            data,
        });
    };

    /**
     * <summary>Deletes (soft deletes by setting isActive to false) an account.</summary>
     */
    static deleteAccount = async (id: number, companyId: number) => {
        // Verify account belongs to company
        const account = await prisma.account.findFirst({
            where: { id, companyId }
        });
        
        if (!account) {
            throw new Error('Account not found');
        }

        return await prisma.account.update({
            where: { id },
            data: { isActive: false },
        });
    };
}