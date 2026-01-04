import { PrismaClient, PartyType } from '@prisma/client';
import { prisma } from '../config/db'; 

export class PartyService {
    /**
     * <summary>Creates a new party (customer or supplier).</summary>
     */
    static createParty = async (companyId: number, data: {
        type: PartyType;
        name: string;
        email?: string;
        phone?: string;
        address?: string;
    }) => {
        return await prisma.party.create({
            data: {
                companyId,
                type: data.type,
                name: data.name,
                email: data.email,
                phone: data.phone,
                address: data.address,
            },
        });
    };

    /**
     * <summary>Gets all parties for a company, optionally filtered by type.</summary>
     */
    static getParties = async (companyId: number, type?: PartyType) => {
        return await prisma.party.findMany({
            where: {
                companyId,
                ...(type && { type }),
                isActive: true,
            },
            orderBy: { name: 'asc' },
        });
    };

    /**
     * <summary>Gets a party by ID.</summary>
     */
    static getPartyById = async (id: number, companyId: number) => {
        return await prisma.party.findFirst({
            where: {
                id,
                companyId,
            },
            include: {
                salesInvoices: true,
                purchaseBills: true,
            },
        });
    };

    /**
     * <summary>Updates a party.</summary>
     */
    static updateParty = async (id: number, companyId: number, data: {
        name?: string;
        email?: string;
        phone?: string;
        address?: string;
        isActive?: boolean;
    }) => {
        // Verify party belongs to company
        const party = await prisma.party.findFirst({
            where: { id, companyId },
        });

        if (!party) {
            throw new Error('Party not found');
        }

        return await prisma.party.update({
            where: { id },
            data,
        });
    };

    /**
     * <summary>Deletes (soft deletes) a party by setting isActive to false.</summary>
     */
    static deleteParty = async (id: number, companyId: number) => {
        // Verify party belongs to company
        const party = await prisma.party.findFirst({
            where: { id, companyId },
        });

        if (!party) {
            throw new Error('Party not found');
        }

        return await prisma.party.update({
            where: { id },
            data: { isActive: false },
        });
    };
}

