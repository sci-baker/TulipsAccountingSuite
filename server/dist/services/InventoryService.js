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
exports.InventoryService = void 0;
const db_1 = require("../config/db");
class InventoryService {
}
exports.InventoryService = InventoryService;
_a = InventoryService;
/**
 * <summary>Creates a new product in the inventory.</summary>
 */
InventoryService.addProduct = (companyId, data) => __awaiter(void 0, void 0, void 0, function* () {
    return yield db_1.prisma.product.create({
        data: {
            companyId,
            name: data.name,
            sku: data.sku,
            categoryId: Number(data.categoryId),
            salePrice: data.salePrice,
            purchasePrice: data.purchasePrice,
            reorderLevel: data.reorderLevel || 0,
            quantityOnHand: data.initialQuantity || 0,
        },
    });
});
/**
 * <summary>Retrieves all products for a specific company.</summary>
 */
InventoryService.getProducts = (companyId) => __awaiter(void 0, void 0, void 0, function* () {
    return yield db_1.prisma.product.findMany({
        where: { companyId },
        include: { category: true } // جلب بيانات الفئة مع المنتج
    });
});
/**
 * <summary>Retrieves a product by its ID.</summary>
 */
InventoryService.getProductById = (id) => __awaiter(void 0, void 0, void 0, function* () {
    return yield db_1.prisma.product.findUnique({
        where: { id },
        include: { category: true, inventoryMovements: true }
    });
});
/**
 * <summary>Updates product information.</summary>
 */
InventoryService.updateProduct = (id, data) => __awaiter(void 0, void 0, void 0, function* () {
    return yield db_1.prisma.product.update({
        where: { id },
        data,
    });
});
/**
 * <summary>Deletes a product from the system.</summary>
 */
InventoryService.deleteProduct = (id) => __awaiter(void 0, void 0, void 0, function* () {
    return yield db_1.prisma.product.delete({
        where: { id },
    });
});
/**
 * <summary>Creates an inventory movement and updates the Product's quantityOnHand.</summary>
 */
InventoryService.createInventoryMovement = (companyId, movementData) => __awaiter(void 0, void 0, void 0, function* () {
    const { productId, type, quantity, unitCost, referenceType, referenceId } = movementData;
    return yield db_1.prisma.$transaction((tx) => __awaiter(void 0, void 0, void 0, function* () {
        // 1. تسجيل حركة المخزون
        const movement = yield tx.inventoryMovement.create({
            data: {
                companyId,
                productId: Number(productId),
                type: type,
                quantity: quantity,
                unitCost: unitCost,
                referenceType,
                referenceId,
            },
        });
        // 2. تحديث الكمية المتوفرة في جدول المنتجات
        const adjustment = (type === 'IN' || (type === 'ADJUST' && quantity > 0)) ? quantity : -quantity;
        yield tx.product.update({
            where: { id: Number(productId) },
            data: {
                quantityOnHand: {
                    increment: adjustment
                }
            }
        });
        return movement;
    }));
});
/**
 * <summary>Creates a new product category.</summary>
 */
InventoryService.createCategory = (companyId, name) => __awaiter(void 0, void 0, void 0, function* () {
    return yield db_1.prisma.productCategory.create({
        data: {
            companyId,
            name,
        },
    });
});
/**
 * <summary>Gets all product categories for a company.</summary>
 */
InventoryService.getCategories = (companyId) => __awaiter(void 0, void 0, void 0, function* () {
    return yield db_1.prisma.productCategory.findMany({
        where: { companyId },
        include: {
            _count: {
                select: { products: true },
            },
        },
        orderBy: { name: 'asc' },
    });
});
/**
 * <summary>Gets a category by ID.</summary>
 */
InventoryService.getCategoryById = (id, companyId) => __awaiter(void 0, void 0, void 0, function* () {
    return yield db_1.prisma.productCategory.findFirst({
        where: {
            id,
            companyId,
        },
        include: {
            products: true,
        },
    });
});
/**
 * <summary>Updates a product category.</summary>
 */
InventoryService.updateCategory = (id, companyId, name) => __awaiter(void 0, void 0, void 0, function* () {
    const category = yield db_1.prisma.productCategory.findFirst({
        where: { id, companyId },
    });
    if (!category) {
        throw new Error('Category not found');
    }
    return yield db_1.prisma.productCategory.update({
        where: { id },
        data: { name },
    });
});
/**
 * <summary>Deletes a product category.</summary>
 */
InventoryService.deleteCategory = (id, companyId) => __awaiter(void 0, void 0, void 0, function* () {
    const category = yield db_1.prisma.productCategory.findFirst({
        where: { id, companyId },
        include: {
            _count: {
                select: { products: true },
            },
        },
    });
    if (!category) {
        throw new Error('Category not found');
    }
    if (category._count.products > 0) {
        throw new Error('Cannot delete category with existing products');
    }
    return yield db_1.prisma.productCategory.delete({
        where: { id },
    });
});
