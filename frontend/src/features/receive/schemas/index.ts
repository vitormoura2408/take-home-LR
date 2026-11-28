export type Currency = 'BRL' | 'USD' | 'EUR';

export type Method = 'PIX' | 'ACH' | 'WIRE' | 'SWIFT' | 'SEPA';

export type Origin = 'own' | 'person' | 'company';

export type ReceiptStatus = 'under_review' | 'cleared' | 'reversed';

export interface Receipt {
  id: string;
  senderName: string;
  senderDocument: string;
  senderInstitution: string;
  senderCountry: string;
  method: Method;
  currency: Currency;
  amountSource: number;
  quoteRate: number;
  finalRate: number | null;
  amountUsd: number | null;
  status: ReceiptStatus;
  reference: string;
  traceId: string;
  depositRef: string;
  receivedAt: string;
  clearedAt: string | null;
}

export interface ReceiveRequest {
  amount: number;
  currency: Currency;
  method: Method;
  origin: Origin;
}
