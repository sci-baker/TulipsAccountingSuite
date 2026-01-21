export type AccountType =
  | 'ASSET'
  | 'LIABILITY'
  | 'EQUITY'
  | 'REVENUE'
  | 'EXPENSE';

  export interface Account {
    id: number;
    companyId: number;
    code: string;
    name: string;
    type: 'Asset' | 'Liability' | 'Equity' | 'Revenue' | 'Expense' | string;
    parentAccountId?: number | null;
    isActive: boolean;
    childAccounts?: Account[]; // لدعم العرض الشجري
  }

export interface CreateAccountDto {
  companyId: number;
  name: string;
  type: AccountType;
  code?: string;
  openingBalance?: number;
}
