"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const InventoryController_1 = require("../controllers/InventoryController");
const AuthMiddleware_1 = require("../middlewares/AuthMiddleware");
const router = (0, express_1.Router)();
/**
 * ملاحظة التنظيم:
 * يفضل ربط هذا الملف في app.ts كالتالي:
 * app.use('/api', inventoryRoutes);
 */
// --- إدارة المنتجات (Products) ---
// POST /api/products - إنشاء منتج جديد في المخزون
router.post('/products', AuthMiddleware_1.AuthMiddleware, InventoryController_1.InventoryController.addProduct);
// GET /api/products - جلب جميع منتجات الشركة (مع بيانات الفئات)
router.get('/products', AuthMiddleware_1.AuthMiddleware, InventoryController_1.InventoryController.getProducts);
// GET /api/products/:id - جلب تفاصيل منتج معين مع حركات مخزونه
router.get('/products/:id', AuthMiddleware_1.AuthMiddleware, InventoryController_1.InventoryController.getProductById);
// PUT /api/products/:id - تحديث بيانات منتج (السعر، الاسم، إلخ)
router.put('/products/:id', AuthMiddleware_1.AuthMiddleware, InventoryController_1.InventoryController.updateProduct);
// DELETE /api/products/:id - حذف منتج من النظام
router.delete('/products/:id', AuthMiddleware_1.AuthMiddleware, InventoryController_1.InventoryController.deleteProduct);
// --- حركات المخزون (Inventory Movements) ---
// POST /api/inventory-movements - تسجيل حركة مخزنية يدوية (إضافة، خصم، تسوية)
// ملاحظة: تم تعديل اسم الميثود ليتطابق مع الكنترولر الذي أنشأناه (createMovement)
router.post('/inventory-movements', AuthMiddleware_1.AuthMiddleware, InventoryController_1.InventoryController.createMovement);
// --- إدارة فئات المنتجات (Product Categories) ---
// POST /api/product-categories - إنشاء فئة منتجات جديدة
router.post('/product-categories', AuthMiddleware_1.AuthMiddleware, InventoryController_1.InventoryController.createCategory);
// GET /api/product-categories - جلب جميع فئات المنتجات للشركة
router.get('/product-categories', AuthMiddleware_1.AuthMiddleware, InventoryController_1.InventoryController.getCategories);
// GET /api/product-categories/:id - جلب تفاصيل فئة محددة
router.get('/product-categories/:id', AuthMiddleware_1.AuthMiddleware, InventoryController_1.InventoryController.getCategoryById);
// PUT /api/product-categories/:id - تحديث فئة منتجات
router.put('/product-categories/:id', AuthMiddleware_1.AuthMiddleware, InventoryController_1.InventoryController.updateCategory);
// DELETE /api/product-categories/:id - حذف فئة منتجات
router.delete('/product-categories/:id', AuthMiddleware_1.AuthMiddleware, InventoryController_1.InventoryController.deleteCategory);
exports.default = router;
