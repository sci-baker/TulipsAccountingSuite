import { PrismaClient, MovementType } from '@prisma/client';
import { prisma } from '../config/db'; 

export class InventoryService {
    /**
     * <summary>Creates a new product in the inventory.</summary>
     */
    static addProduct = async (companyId: number, data: any) => {
        return await prisma.product.create({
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
    };

    /**
     * <summary>Retrieves all products for a specific company.</summary>
     */
    static getProducts = async (companyId: number) => {
        return await prisma.product.findMany({
            where: { companyId },
            include: { category: true } // جلب بيانات الفئة مع المنتج
        });
    };

    /**
     * <summary>Retrieves a product by its ID.</summary>
     */
    static getProductById = async (id: number) => {
        return await prisma.product.findUnique({
            where: { id },
            include: { category: true, inventoryMovements: true }
        });
    };

    /**
     * <summary>Updates product information.</summary>
     */
    static updateProduct = async (id: number, data: any) => {
        return await prisma.product.update({
            where: { id },
            data,
        });
    };

    /**
     * <summary>Deletes a product from the system.</summary>
     */
    static deleteProduct = async (id: number) => {
        return await prisma.product.delete({
            where: { id },
        });
    };

    /**
     * <summary>Creates an inventory movement and updates the Product's quantityOnHand.</summary>
     */
    static createInventoryMovement = async (companyId: number, movementData: any) => {
        const { productId, type, quantity, unitCost, referenceType, referenceId } = movementData;

        return await prisma.$transaction(async (tx) => {
            // 1. تسجيل حركة المخزون
            const movement = await tx.inventoryMovement.create({
                data: {
                    companyId,
                    productId: Number(productId),
                    type: type as MovementType,
                    quantity: quantity,
                    unitCost: unitCost,
                    referenceType,
                    referenceId,
                },
            });

            // 2. تحديث الكمية المتوفرة في جدول المنتجات
            const adjustment = (type === 'IN' || (type === 'ADJUST' && quantity > 0)) ? quantity : -quantity;

            await tx.product.update({
                where: { id: Number(productId) },
                data: {
                    quantityOnHand: {
                        increment: adjustment
                    }
                }
            });

            return movement;
        });
    };

    /**
     * <summary>Creates a new product category.</summary>
     */
    static createCategory = async (companyId: number, name: string) => {
        return await prisma.productCategory.create({
            data: {
                companyId,
                name,
            },
        });
    };

    /**
     * <summary>Gets all product categories for a company.</summary>
     */
    static getCategories = async (companyId: number) => {
        return await prisma.productCategory.findMany({
            where: { companyId },
            include: {
                _count: {
                    select: { products: true },
                },
            },
            orderBy: { name: 'asc' },
        });
    };

    /**
     * <summary>Gets a category by ID.</summary>
     */
    static getCategoryById = async (id: number, companyId: number) => {
        return await prisma.productCategory.findFirst({
            where: {
                id,
                companyId,
            },
            include: {
                products: true,
            },
        });
    };

    /**
     * <summary>Updates a product category.</summary>
     */
    static updateCategory = async (id: number, companyId: number, name: string) => {
        const category = await prisma.productCategory.findFirst({
            where: { id, companyId },
        });

        if (!category) {
            throw new Error('Category not found');
        }

        return await prisma.productCategory.update({
            where: { id },
            data: { name },
        });
    };

    /**
     * <summary>Deletes a product category.</summary>
     */
    static deleteCategory = async (id: number, companyId: number) => {
        const category = await prisma.productCategory.findFirst({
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

        return await prisma.productCategory.delete({
            where: { id },
        });
    };
}