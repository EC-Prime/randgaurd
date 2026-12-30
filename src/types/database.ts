// An interface defines the exact shape of an object
//Export allows your interface and other types of data to be accessible by other files in the repo folder.

//Creates a union of the only acceptable statuses
export type InvoiceStatus = 'DRAFT' | 'SENT' | 'PAID' | 'OVERDUE';

export interface InvoiceItem {
  id: string;
  description: string;
  quantity: number;
  unit_price_cents: number; // e.g. R150.00 = 15000
}

export interface InvoiceTotals {
  subtotal_cents: number;
  vat_cents: number;
  total_cents: number;
}
