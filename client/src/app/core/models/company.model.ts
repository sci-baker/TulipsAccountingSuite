export interface Company {
    id: number;
    name: string;
    address?: string | null;
    currencyCode: string;
    timezone: string;
    createdById: number;
    createdAt?: string;
  }
  
  export interface CreateCompanyDto {
    name: string;
    address?: string | null;
    currencyCode?: string;
    timezone?: string;
  }
  