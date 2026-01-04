import { Request, Response } from 'express';
import { InventoryService } from '../../services/InventoryService';

/**
 * Controller for managing products and inventory movements.
 */
export class InventoryController {

    /**
     * <summary>POST /api/products: Adds a new product to the company inventory.</summary>
     */
    static addProduct = async (req: any, res: Response) => {
        try {
            const companyId = Number(req.user.companyId);
            const product = await InventoryService.addProduct(companyId, req.body);
            res.status(201).json(product);
        } catch (error: any) {
            res.status(400).json({ message: error.message });
        }
    };

    /**
     * <summary>GET /api/products: Retrieves all products belonging to the user's company.</summary>
     */
    static getProducts = async (req: any, res: Response) => {
        try {
            const companyId = Number(req.user.companyId);
            const products = await InventoryService.getProducts(companyId);
            res.status(200).json(products);
        } catch (error: any) {
            res.status(400).json({ message: error.message });
        }
    };

    /**
     * <summary>GET /api/products/:id: Retrieves specific product details by ID.</summary>
     */
    static getProductById = async (req: any, res: Response) => {
        try {
            const product = await InventoryService.getProductById(Number(req.params.id));
            if (!product || product.companyId !== Number(req.user.companyId)) {
                return res.status(404).json({ message: "Product not found" });
            }
            res.status(200).json(product);
        } catch (error: any) {
            res.status(400).json({ message: error.message });
        }
    };

    /**
     * <summary>PUT /api/products/:id: Updates product details like price or SKU.</summary>
     */
    static updateProduct = async (req: any, res: Response) => {
        try {
            const id = Number(req.params.id);
            // Verify product belongs to company
            const product = await InventoryService.getProductById(id);
            if (!product || product.companyId !== Number(req.user.companyId)) {
                return res.status(404).json({ message: "Product not found" });
            }
            const updatedProduct = await InventoryService.updateProduct(id, req.body);
            res.status(200).json(updatedProduct);
        } catch (error: any) {
            res.status(400).json({ message: error.message });
        }
    };

    /**
     * <summary>DELETE /api/products/:id: Removes a product from the database.</summary>
     */
    static deleteProduct = async (req: any, res: Response) => {
        try {
            const id = Number(req.params.id);
            // Verify product belongs to company
            const product = await InventoryService.getProductById(id);
            if (!product || product.companyId !== Number(req.user.companyId)) {
                return res.status(404).json({ message: "Product not found" });
            }
            await InventoryService.deleteProduct(id);
            res.status(200).json({ message: "Product deleted successfully" });
        } catch (error: any) {
            res.status(400).json({ message: "Cannot delete product: " + error.message });
        }
    };

    /**
     * <summary>POST /api/inventory-movements: Records a manual stock movement (IN/OUT/ADJUST).</summary>
     */
    static createMovement = async (req: any, res: Response) => {
        try {
            const companyId = Number(req.user.companyId);
            const movement = await InventoryService.createInventoryMovement(companyId, req.body);
            res.status(201).json(movement);
        } catch (error: any) {
            res.status(400).json({ message: error.message });
        }
    };

    /**
     * <summary>POST /api/product-categories: Creates a new product category.</summary>
     */
    static createCategory = async (req: any, res: Response) => {
        try {
            const { name } = req.body;
            const category = await InventoryService.createCategory(Number(req.user.companyId), name);
            res.status(201).json(category);
        } catch (error: any) {
            res.status(400).json({ message: error.message });
        }
    };

    /**
     * <summary>GET /api/product-categories: Gets all product categories.</summary>
     */
    static getCategories = async (req: any, res: Response) => {
        try {
            const categories = await InventoryService.getCategories(Number(req.user.companyId));
            res.status(200).json(categories);
        } catch (error: any) {
            res.status(400).json({ message: error.message });
        }
    };

    /**
     * <summary>GET /api/product-categories/:id: Gets a category by ID.</summary>
     */
    static getCategoryById = async (req: any, res: Response) => {
        try {
            const id = Number(req.params.id);
            const category = await InventoryService.getCategoryById(id, Number(req.user.companyId));
            if (!category) return res.status(404).json({ message: 'Category not found' });
            res.status(200).json(category);
        } catch (error: any) {
            res.status(400).json({ message: error.message });
        }
    };

    /**
     * <summary>PUT /api/product-categories/:id: Updates a category.</summary>
     */
    static updateCategory = async (req: any, res: Response) => {
        try {
            const id = Number(req.params.id);
            const { name } = req.body;
            const updated = await InventoryService.updateCategory(id, Number(req.user.companyId), name);
            res.status(200).json(updated);
        } catch (error: any) {
            res.status(400).json({ message: error.message });
        }
    };

    /**
     * <summary>DELETE /api/product-categories/:id: Deletes a category.</summary>
     */
    static deleteCategory = async (req: any, res: Response) => {
        try {
            const id = Number(req.params.id);
            await InventoryService.deleteCategory(id, Number(req.user.companyId));
            res.status(200).json({ message: 'Category deleted successfully' });
        } catch (error: any) {
            res.status(400).json({ message: error.message });
        }
    };
}