export interface CompanySettings {
    id?: number;
    companyId: number;
    arAccountId?: number | null;        // Accounts Receivable (المدينون)
    apAccountId?: number | null;        // Accounts Payable (الدائنون)
    inventoryAccountId?: number | null; // Inventory (المخزون)
    revenueAccountId?: number | null;   // Revenue/Sales (المبيعات)
    cogsAccountId?: number | null;      // COGS (تكلفة المبيعات)
  }