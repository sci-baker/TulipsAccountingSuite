import { Request, Response } from 'express';
import { SettingsService } from '../../services/SettingsService';

export class SettingsController {
    /**
     * <summary>Gets company settings.</summary>
     */
    static getSettings = async (req: any, res: Response) => {
        try {
            const settings = await SettingsService.getCompanySettings(Number(req.user.companyId));
            res.status(200).json(settings);
        } catch (error: any) {
            res.status(400).json({ message: error.message });
        }
    };

    /**
     * <summary>Updates company settings.</summary>
     */
    static updateSettings = async (req: any, res: Response) => {
        try {
            const { arAccountId, apAccountId, inventoryAccountId, revenueAccountId, cogsAccountId } = req.body;
            const updated = await SettingsService.updateCompanySettings(Number(req.user.companyId), {
                arAccountId: arAccountId ? Number(arAccountId) : null,
                apAccountId: apAccountId ? Number(apAccountId) : null,
                inventoryAccountId: inventoryAccountId ? Number(inventoryAccountId) : null,
                revenueAccountId: revenueAccountId ? Number(revenueAccountId) : null,
                cogsAccountId: cogsAccountId ? Number(cogsAccountId) : null,
            });
            res.status(200).json(updated);
        } catch (error: any) {
            res.status(400).json({ message: error.message });
        }
    };
}

