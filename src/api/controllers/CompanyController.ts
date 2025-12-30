import { Request, Response } from 'express';
import { CompanyService } from '../../services/CompanyService';

export class CompanyController {
    /**
     * <summary>Creates a new company.</summary>
     */
    static createCompany = async (req: any, res: Response) => {
        const { name, address, currencyCode } = req.body;
        try {
            // نمرر الـ userId من التوكن (req.user.id)
            const company = await CompanyService.createCompany(name, address, currencyCode, req.user.id);
            res.status(201).json(company);
        } catch (error: any) {
            res.status(400).json({ message: error.message });
        }
    };

    /**
     * <summary>Gets all companies for the current user.</summary>
     */
    static getCompanies = async (req: any, res: Response) => {
        try {
            const companies = await CompanyService.getCompanies(Number(req.user.id));
            res.status(200).json(companies);
        } catch (error: any) {
            res.status(400).json({ message: error.message });
        }
    };

    /**
     * <summary>Gets a company by ID.</summary>
     */
    static getCompanyById = async (req: Request, res: Response) => {
        try {
            const id = Number(req.params.id); // تحويل ID إلى Number
            const company = await CompanyService.getCompanyById(id);
            if (!company) return res.status(404).json({ message: "Company not found" });
            res.status(200).json(company);
        } catch (error: any) {
            res.status(400).json({ message: error.message });
        }
    };

    /**
     * <summary>Updates company data.</summary>
     */
    static updateCompany = async (req: Request, res: Response) => {
        try {
            const id = Number(req.params.id);
            const updated = await CompanyService.updateCompany(id, req.body);
            res.status(200).json(updated);
        } catch (error: any) {
            res.status(400).json({ message: error.message });
        }
    };

    /**
     * <summary>Soft deletes a company.</summary>
     */
    static deleteCompany = async (req: Request, res: Response) => {
        try {
            const id = Number(req.params.id);
            await CompanyService.deleteCompany(id);
            res.status(200).json({ message: "Company soft-deleted successfully" });
        } catch (error: any) {
            res.status(400).json({ message: error.message });
        }
    };
}