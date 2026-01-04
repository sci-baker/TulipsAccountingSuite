"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var _a;
Object.defineProperty(exports, "__esModule", { value: true });
exports.InventoryController = void 0;
const InventoryService_1 = require("../../services/InventoryService");
/**
 * Controller for managing products and inventory movements.
 */
class InventoryController {
}
exports.InventoryController = InventoryController;
_a = InventoryController;
/**
 * <summary>POST /api/products: Adds a new product to the company inventory.</summary>
 */
InventoryController.addProduct = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const companyId = Number(req.user.companyId);
        const product = yield InventoryService_1.InventoryService.addProduct(companyId, req.body);
        res.status(201).json(product);
    }
    catch (error) {
        res.status(400).json({ message: error.message });
    }
});
/**
 * <summary>GET /api/products: Retrieves all products belonging to the user's company.</summary>
 */
InventoryController.getProducts = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const companyId = Number(req.user.companyId);
        const products = yield InventoryService_1.InventoryService.getProducts(companyId);
        res.status(200).json(products);
    }
    catch (error) {
        res.status(400).json({ message: error.message });
    }
});
/**
 * <summary>GET /api/products/:id: Retrieves specific product details by ID.</summary>
 */
InventoryController.getProductById = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const product = yield InventoryService_1.InventoryService.getProductById(Number(req.params.id));
        if (!product || product.companyId !== Number(req.user.companyId)) {
            return res.status(404).json({ message: "Product not found" });
        }
        res.status(200).json(product);
    }
    catch (error) {
        res.status(400).json({ message: error.message });
    }
});
/**
 * <summary>PUT /api/products/:id: Updates product details like price or SKU.</summary>
 */
InventoryController.updateProduct = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const id = Number(req.params.id);
        // Verify product belongs to company
        const product = yield InventoryService_1.InventoryService.getProductById(id);
        if (!product || product.companyId !== Number(req.user.companyId)) {
            return res.status(404).json({ message: "Product not found" });
        }
        const updatedProduct = yield InventoryService_1.InventoryService.updateProduct(id, req.body);
        res.status(200).json(updatedProduct);
    }
    catch (error) {
        res.status(400).json({ message: error.message });
    }
});
/**
 * <summary>DELETE /api/products/:id: Removes a product from the database.</summary>
 */
InventoryController.deleteProduct = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const id = Number(req.params.id);
        // Verify product belongs to company
        const product = yield InventoryService_1.InventoryService.getProductById(id);
        if (!product || product.companyId !== Number(req.user.companyId)) {
            return res.status(404).json({ message: "Product not found" });
        }
        yield InventoryService_1.InventoryService.deleteProduct(id);
        res.status(200).json({ message: "Product deleted successfully" });
    }
    catch (error) {
        res.status(400).json({ message: "Cannot delete product: " + error.message });
    }
});
/**
 * <summary>POST /api/inventory-movements: Records a manual stock movement (IN/OUT/ADJUST).</summary>
 */
InventoryController.createMovement = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const companyId = Number(req.user.companyId);
        const movement = yield InventoryService_1.InventoryService.createInventoryMovement(companyId, req.body);
        res.status(201).json(movement);
    }
    catch (error) {
        res.status(400).json({ message: error.message });
    }
});
/**
 * <summary>POST /api/product-categories: Creates a new product category.</summary>
 */
InventoryController.createCategory = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { name } = req.body;
        const category = yield InventoryService_1.InventoryService.createCategory(Number(req.user.companyId), name);
        res.status(201).json(category);
    }
    catch (error) {
        res.status(400).json({ message: error.message });
    }
});
/**
 * <summary>GET /api/product-categories: Gets all product categories.</summary>
 */
InventoryController.getCategories = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const categories = yield InventoryService_1.InventoryService.getCategories(Number(req.user.companyId));
        res.status(200).json(categories);
    }
    catch (error) {
        res.status(400).json({ message: error.message });
    }
});
/**
 * <summary>GET /api/product-categories/:id: Gets a category by ID.</summary>
 */
InventoryController.getCategoryById = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const id = Number(req.params.id);
        const category = yield InventoryService_1.InventoryService.getCategoryById(id, Number(req.user.companyId));
        if (!category)
            return res.status(404).json({ message: 'Category not found' });
        res.status(200).json(category);
    }
    catch (error) {
        res.status(400).json({ message: error.message });
    }
});
/**
 * <summary>PUT /api/product-categories/:id: Updates a category.</summary>
 */
InventoryController.updateCategory = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const id = Number(req.params.id);
        const { name } = req.body;
        const updated = yield InventoryService_1.InventoryService.updateCategory(id, Number(req.user.companyId), name);
        res.status(200).json(updated);
    }
    catch (error) {
        res.status(400).json({ message: error.message });
    }
});
/**
 * <summary>DELETE /api/product-categories/:id: Deletes a category.</summary>
 */
InventoryController.deleteCategory = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const id = Number(req.params.id);
        yield InventoryService_1.InventoryService.deleteCategory(id, Number(req.user.companyId));
        res.status(200).json({ message: 'Category deleted successfully' });
    }
    catch (error) {
        res.status(400).json({ message: error.message });
    }
});
