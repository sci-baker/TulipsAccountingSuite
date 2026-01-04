import { Request, Response } from 'express';
import { InvoiceService } from '../../services/InvoiceService';

/**
 * Controller for handling Sales Invoices and Purchase Bills.
 */
export class InvoiceController {

    /**
     * <summary>POST /api/sales-invoices: Creates a sales invoice, stock move, and journal entry.</summary>
     */
    static createSalesInvoice = async (req: any, res: Response) => {
        try {
            const companyId = Number(req.user.companyId);
            const invoice = await InvoiceService.createSalesInvoice(companyId, req.body);
            res.status(201).json(invoice);
        } catch (error: any) {
            res.status(400).json({ message: error.message });
        }
    };

    /**
     * <summary>POST /api/purchase-bills: Creates a purchase bill and updates stock.</summary>
     */
    static createPurchaseBill = async (req: any, res: Response) => {
        try {
            const companyId = Number(req.user.companyId);
            const bill = await InvoiceService.createPurchaseBill(companyId, req.body);
            res.status(201).json(bill);
        } catch (error: any) {
            res.status(400).json({ message: error.message });
        }
    };

    /**
     * <summary>GET /api/sales-invoices: Retrieves all sales invoices.</summary>
     */
    static getSalesInvoices = async (req: any, res: Response) => {
        try {
            const invoices = await InvoiceService.getSalesInvoices(Number(req.user.companyId));
            res.status(200).json(invoices);
        } catch (error: any) {
            res.status(400).json({ message: error.message });
        }
    };

    /**
     * <summary>GET /api/sales-invoices/:id: Retrieves a single invoice by ID.</summary>
     */
    static getInvoiceById = async (req: any, res: Response) => {
        try {
            const invoice = await InvoiceService.getSalesInvoiceById(Number(req.params.id));
            if (!invoice || invoice.companyId !== Number(req.user.companyId)) {
                return res.status(404).json({ message: "Invoice not found" });
            }
            res.status(200).json(invoice);
        } catch (error: any) {
            res.status(400).json({ message: error.message });
        }
    };

    /**
     * <summary>DELETE /api/sales-invoices/:id: Voids/Deletes an invoice.</summary>
     */
    static deleteInvoice = async (req: Request, res: Response) => {
        // منطق الحذف هنا يعتمد على سياسة النظام (يفضل عمل Void وليس حذف نهائي)
        res.status(501).json({ message: "Not implemented: Use VOID status instead of hard delete." });
    };

    /**
     * <summary>GET /api/purchase-bills: Retrieves all purchase bills.</summary>
     */
    static getPurchaseBills = async (req: any, res: Response) => {
        try {
            const bills = await InvoiceService.getPurchaseBills(Number(req.user.companyId));
            res.status(200).json(bills);
        } catch (error: any) {
            res.status(400).json({ message: error.message });
        }
    };

    /**
     * <summary>GET /api/purchase-bills/:id: Retrieves a single purchase bill by ID.</summary>
     */
    static getPurchaseBillById = async (req: any, res: Response) => {
        try {
            const id = Number(req.params.id);
            const bill = await InvoiceService.getPurchaseBillById(id, Number(req.user.companyId));
            if (!bill) return res.status(404).json({ message: 'Purchase bill not found' });
            res.status(200).json(bill);
        } catch (error: any) {
            res.status(400).json({ message: error.message });
        }
    };

    /**
     * <summary>PUT /api/purchase-bills/:id: Updates a purchase bill.</summary>
     */
    static updatePurchaseBill = async (req: any, res: Response) => {
        try {
            const id = Number(req.params.id);
            const updated = await InvoiceService.updatePurchaseBill(id, Number(req.user.companyId), req.body);
            res.status(200).json(updated);
        } catch (error: any) {
            res.status(400).json({ message: error.message });
        }
    };

    /**
     * <summary>DELETE /api/purchase-bills/:id: Deletes (voids) a purchase bill.</summary>
     */
    static deletePurchaseBill = async (req: any, res: Response) => {
        try {
            const id = Number(req.params.id);
            await InvoiceService.deletePurchaseBill(id, Number(req.user.companyId));
            res.status(200).json({ message: 'Purchase bill deleted/voided successfully' });
        } catch (error: any) {
            res.status(400).json({ message: error.message });
        }
    };
}