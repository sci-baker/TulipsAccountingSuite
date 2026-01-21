import { Request, Response } from 'express';
import { AccountService } from '../../services/AccountService';

export class AccountController {
    /**
     * <summary>POST /api/accounts</summary>
     */
    static createAccount = async (req: any, res: Response) => {
        const { name, type, code } = req.body;
        try {
            const companyId = Number(req.user.cid); // استخدام cid من JWT
            const result = await AccountService.createAccount(name, type, code, companyId);
            res.status(201).json(result);
        } catch (error: any) {
            res.status(400).json({ message: error.message });
        }
    };

    /**
     * <summary>GET /api/accounts</summary>
     */
    static getAccounts = async (req: any, res: Response) => {
        try {
            const accounts = await AccountService.getAccounts(Number(req.user.cid));
            res.status(200).json(accounts);
        } catch (error: any) {
            res.status(400).json({ message: error.message });
        }
    };

    /**
     * <summary>POST /api/journal-entries</summary>
     */
    static createJournalEntry = async (req: any, res: Response) => {
        try {
            const entry = await AccountService.createJournalEntry(Number(req.user.cid), req.body);
            res.status(201).json(entry);
        } catch (error: any) {
            res.status(400).json({ message: error.message });
        }
    };

    /**
     * <summary>GET /api/journal-entries</summary>
     */
    static getJournalEntries = async (req: any, res: Response) => {
        try {
            const entries = await AccountService.getJournalEntries(Number(req.user.cid));
            res.status(200).json(entries);
        } catch (error: any) {
            res.status(400).json({ message: error.message });
        }
    };

    /**
     * <summary>GET /api/accounts/:id</summary>
     */
    static getAccountById = async (req: any, res: Response) => {
        try {
            const id = Number(req.params.id);
            const account = await AccountService.getAccountById(id, Number(req.user.cid));
            if (!account) return res.status(404).json({ message: 'Account not found' });
            res.status(200).json(account);
        } catch (error: any) {
            res.status(400).json({ message: error.message });
        }
    };

    /**
     * <summary>PUT /api/accounts/:id</summary>
     */
    static updateAccount = async (req: any, res: Response) => {
        try {
            const id = Number(req.params.id);
            const updated = await AccountService.updateAccount(id, Number(req.user.cid), req.body);
            res.status(200).json(updated);
        } catch (error: any) {
            res.status(400).json({ message: error.message });
        }
    };

    /**
     * <summary>DELETE /api/accounts/:id</summary>
     */
    static deleteAccount = async (req: any, res: Response) => {
        try {
            const id = Number(req.params.id);
            await AccountService.deleteAccount(id, Number(req.user.cid));
            res.status(200).json({ message: 'Account deleted successfully' });
        } catch (error: any) {
            res.status(400).json({ message: error.message });
        }
    };
}