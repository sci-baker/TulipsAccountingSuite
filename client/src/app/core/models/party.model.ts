export type PartyType = 'CUSTOMER' | 'SUPPLIER' | 'BOTH';

export interface Party {
    id: number;
    companyId: number; // ضروري
    type: 'CUSTOMER' | 'SUPPLIER' | 'BOTH';
    name: string;
    email?: string;
    phone?: string;
    address?: string;
    isActive: boolean; // موجود في بريزما
  }
export interface CreatePartyDto {
  name: string;
  type: PartyType;
  phone?: string;
  email?: string;
  address?: string;
}
