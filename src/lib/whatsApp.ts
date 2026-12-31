/**
 * 1. Normalizes a South African phone number to international digits (no '+').
 * Examples: "082 123 4567" -> "27821234567" | "+27 82 123 4567" -> "27821234567"
 */
export function formatSAPhone(phone: string): string {
  // TODO: Strip all non-digit characters using phone.replace(/\D/g, '')
  const digitsOnly = phone.replace(/\D/g, '')

  const formattedNum = digitsOnly.startsWith('0') ? digitsOnly.replace('0', '27'): digitsOnly
  // TODO: If the cleaned string starts with '0', replace that leading '0' with '27'
  // TODO: Return the cleaned international digit string
  //throw new Error('Not implemented');
    
  return formattedNum;
}

/**
 * 2. Builds a pre-filled WhatsApp click-to-chat URL for an invoice.
 */
export function buildWhatsAppInvoiceLink(params: {
  clientName: string;
  clientPhone: string;
  businessName: string;
  invoiceNumber: string;
  formattedTotal: string; // e.g. "R 1,437.50"
  invoiceUrl: string;     // e.g. "https://vercel.app"
}): string {
  // TODO: Format params.clientPhone using formatSAPhone(...)
  const validNumber = formatSAPhone(params.clientPhone);
  // TODO: Build a clean, polite message string containing all the invoice details
  const message = encodeURIComponent(`Hi ${params.clientName}, here is the invoice${params.invoiceNumber}, from ${params.businessName}, for ${params.formattedTotal}. View and pay it here: ${params.invoiceUrl}`)
  // TODO: Encode the message with encodeURIComponent(message)
  // TODO: Return `https://wa.me{cleanPhone}?text=${encodedMessage}`

  return `https://wa.me/${validNumber}?text=${message}`
  
}
