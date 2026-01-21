export interface ProductCategory {
  id: number;
  companyId: number;
  name: string;
  _count?: { products: number }; // للمعلومات الإحصائية
}

export interface Product {
  id: number;
  companyId: number;
  sku?: string;
  name: string;
  categoryId: number;
  salePrice: number;
  purchasePrice: number;
  quantityOnHand: number;
  reorderLevel: number;
  category?: ProductCategory; // للعرض في الجدول
}