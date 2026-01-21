export interface PurchaseBill {
    id: number;
    companyId: number;
    billNo: string;
    supplierId: number;
    billDate: string;
    dueDate?: string | null;
    status: 'DRAFT' | 'POSTED' | 'VOID';
    totalAmount: number;
    journalEntryId?: number | null;
    
    // Relations
    supplier?: any; 
    lines?: PurchaseBillLine[];
  }
  
  export interface PurchaseBillLine {
    id: number;
    companyId: number;
    purchaseBillId: number;
    productId: number;
    quantity: number;
    unitPrice: number;
    lineTotal: number;
    product?: any;
  }