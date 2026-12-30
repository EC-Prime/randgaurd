 import { InvoiceItem, InvoiceTotals } from '@/types/database';
import { setDevValidationWorker } from 'next/dist/server/app-render/dev-validation-worker-globals';

/**
 * 1. Converts a Rand string or number from a form input into integer cents.
 * Example: "150.50" -> 15050 | 0 -> 0
 */

//Guard close approach
export function randsToCents(rands: string | number): number {
  // TODO: Convert rands to a number, handle NaN/negative inputs safely,
  const randInput = Number(rands)  
  if(Number.isFinite(randInput) || randInput < 0 ){
    throw new Error('Invalid input!');
    }
    return Math.round(randInput * 100);
  // multiply by 100, and return Math.round(...)
  
  
}

/**
 * 2. Sums all line items and calculates optional 15% South African VAT.
 * Example: [{ quantity: 2, unit_price_cents: 10000 }], vatEnabled = true
 * -> { subtotal_cents: 20000, vat_cents: 3000, total_cents: 23000 }
 */
export function calculateInvoiceTotals(
  items: InvoiceItem[],
  vatEnabled: boolean
): InvoiceTotals {
  // TODO: Use items.reduce(...) to sum (item.quantity * item.unit_price_cents)
  const subtotal_cents = items.reduce((totalSoFar, currentItem)=>{
    return totalSoFar + ( currentItem.quantity *  currentItem.unit_price_cents)
  },0);

  

  // TODO: If vatEnabled is true, vat_cents = Math.round(subtotal_cents * 0.15), else 0
  const vat_cents = vatEnabled ? Math.round(subtotal_cents * 0.15) : 0
  const total_cents = subtotal_cents + vat_cents;
  // TODO: Return { subtotal_cents, vat_cents, total_cents }
  
  return { subtotal_cents, vat_cents, total_cents }
}

/**
 * 3. Formats integer cents into a clean South African Rand display string.
 * Example: 125000 -> "R 1 250,00" or "R 1,250.00"
 */
export function formatZAR(cents: number): string {
  // TODO: Divide cents by 100 and format using Intl.NumberFormat('en-ZA', { style: 'currency', currency: 'ZAR' })
  throw new Error('Not implemented');
}
