import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

export class SequenceService {
    /**
     * <summary>Gets the next sequence number for a document type.</summary>
     */
    static getNextSequence = async (companyId: number, type: string, prefix?: string): Promise<string> => {
        const sequence = await prisma.documentSequence.upsert({
            where: {
                companyId_type: {
                    companyId,
                    type,
                },
            },
            update: {
                lastNo: {
                    increment: 1,
                },
            },
            create: {
                companyId,
                type,
                prefix: prefix || '',
                lastNo: 1,
            },
        });

        const nextNumber = sequence.lastNo.toString().padStart(6, '0');
        return sequence.prefix ? `${sequence.prefix}${nextNumber}` : nextNumber;
    };

    /**
     * <summary>Resets a sequence to a specific number.</summary>
     */
    static resetSequence = async (companyId: number, type: string, lastNo: number) => {
        return await prisma.documentSequence.upsert({
            where: {
                companyId_type: {
                    companyId,
                    type,
                },
            },
            update: {
                lastNo,
            },
            create: {
                companyId,
                type,
                lastNo,
            },
        });
    };

    /**
     * <summary>Gets all sequences for a company.</summary>
     */
    static getSequences = async (companyId: number) => {
        return await prisma.documentSequence.findMany({
            where: { companyId },
            orderBy: { type: 'asc' },
        });
    };
}

