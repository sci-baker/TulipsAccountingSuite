import { PrismaClient, UserStatus } from '@prisma/client';
import { prisma } from '../config/db'; 

export class CompanyService {
    static createCompany = async (name: string, address: string, currencyCode: string, userId: number) => {
        return await prisma.company.create({
            data: {
                name,
                address,
                currencyCode,
                createdById: userId, // السكيما تتطلب وجود createdById
            },
        });
    };

    static getCompanies = async (userId: number) => {
        // Get all companies that the user belongs to through CompanyUser
        return await prisma.company.findMany({
            where: { 
                users: {
                    some: {
                        userId: userId,
                        status: UserStatus.ACTIVE
                    }
                },
                deletedAt: null // جلب الشركات غير المحذوفة فقط
            },
        });
    };

    static getCompanyById = async (companyId: number) => {
        return await prisma.company.findUnique({
            where: { id: companyId },
        });
    };

    static updateCompany = async (companyId: number, data: any) => {
        return await prisma.company.update({
            where: { id: companyId },
            data,
        });
    };

    static deleteCompany = async (companyId: number) => {
        return await prisma.company.update({
            where: { id: companyId },
            data: {
                deletedAt: new Date(), // Soft delete
            },
        });
    };
}
/*
learn about prisma 
soft delete 
data in update
*/