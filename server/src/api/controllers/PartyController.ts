import { Request, Response } from 'express';
import { PartyService } from '../../services/PartyService';

export class PartyController {
    /**
     * <summary>Creates a new party (customer or supplier).</summary>
     */
    static createParty = async (req: any, res: Response) => {
        const { type, name, email, phone, address } = req.body;
        try {
            const party = await PartyService.createParty(Number(req.user.companyId), {
                type,
                name,
                email,
                phone,
                address,
            });
            res.status(201).json(party);
        } catch (error: any) {
            res.status(400).json({ message: error.message });
        }
    };

    /**
     * <summary>Gets all parties for the company, optionally filtered by type.</summary>
     */
    static getParties = async (req: any, res: Response) => {
        try {
            const type = req.query.type; // Optional filter: CUSTOMER, SUPPLIER, or BOTH
            const parties = await PartyService.getParties(
                Number(req.user.companyId),
                type
            );
            res.status(200).json(parties);
        } catch (error: any) {
            res.status(400).json({ message: error.message });
        }
    };

    /**
     * <summary>Gets a party by ID.</summary>
     */
    static getPartyById = async (req: any, res: Response) => {
        try {
            const id = Number(req.params.id);
            const party = await PartyService.getPartyById(id, Number(req.user.companyId));
            if (!party) return res.status(404).json({ message: 'Party not found' });
            res.status(200).json(party);
        } catch (error: any) {
            res.status(400).json({ message: error.message });
        }
    };

    /**
     * <summary>Updates a party.</summary>
     */
    static updateParty = async (req: any, res: Response) => {
        try {
            const id = Number(req.params.id);
            const updated = await PartyService.updateParty(id, Number(req.user.companyId), req.body);
            res.status(200).json(updated);
        } catch (error: any) {
            res.status(400).json({ message: error.message });
        }
    };

    /**
     * <summary>Deletes (soft deletes) a party.</summary>
     */
    static deleteParty = async (req: any, res: Response) => {
        try {
            const id = Number(req.params.id);
            await PartyService.deleteParty(id, Number(req.user.companyId));
            res.status(200).json({ message: 'Party deleted successfully' });
        } catch (error: any) {
            res.status(400).json({ message: error.message });
        }
    };
}

