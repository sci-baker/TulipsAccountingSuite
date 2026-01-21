export interface SalesInvoice {
    id: number;
    invoiceNo: string;
    customerId: number;
    invoiceDate: string;
    dueDate?: string;
    totalAmount: number;
    status: 'DRAFT' | 'POSTED' | 'VOID';
    customer?: { name: string };
    lines: SalesInvoiceLine[];
  }
  
  export interface SalesInvoiceLine {
    productId: number;
    quantity: number;
    unitPrice: number;
    lineTotal: number;
  }