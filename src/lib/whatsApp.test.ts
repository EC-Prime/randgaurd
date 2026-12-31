import { describe, it, expect } from "vitest";
import { buildWhatsAppInvoiceLink, formatSAPhone } from "./whatsApp";

describe("formatSAPhone", () => {
  it("converts a local 082 number to 27 format", () => {
    const result = formatSAPhone('0821234567');
    expect(result).toBe('27821234567')
  });

  it("removes empty spaces and dashes", () => {
    const result = formatSAPhone('082 123-4567')
    expect(result).toBe('27821234567');
  });

  it("accepts numbers in the correct format initially", () => {
    const result = formatSAPhone('+27 82 123 4567')
    expect(result).toBe('27821234567');
  });
});

describe("buildWhatsAppInvoiceLink", () => {
  it("starts with the wa.me prefix and a normalized phone number", () => {
    const link = buildWhatsAppInvoiceLink({
      clientName: "Thandi",
      clientPhone: "082 123 4567",
      businessName: "RandGuard",
      invoiceNumber: "INV-001",
      formattedTotal: "R 1,437.50",
      invoiceUrl: "https://randguard.vercel.app/i/123",
    });

    expect(link).toContain("https://wa.me/27821234567?text=");
  });

  it("uses a URL-encoded message without raw spaces", () => {
    const link = buildWhatsAppInvoiceLink({
      clientName: "Thandi",
      clientPhone: "082 123 4567",
      businessName: "RandGuard",
      invoiceNumber: "INV-001",
      formattedTotal: "R 1,437.50",
      invoiceUrl: "https://randguard.vercel.app/i/123",
    });

    expect(link).not.toContain(" ");
    expect(link).toContain(encodeURIComponent("INV-001"));
    expect(link).toContain(encodeURIComponent("https://randguard.vercel.app/i/123"));
  });
});
