export const WHATSAPP_NUMBER = "5571987654321";
export const WHATSAPP_DISPLAY = "(71) 98765-4321";

export const PHONE_LANDLINE = "(71) 3012-4587";
export const PHONE_LANDLINE_TEL = "7130124587";

export function whatsappUrl(message?: string): string {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export function propertyWhatsAppMessage(title: string, location: string): string {
  return `Olá! Tenho interesse no imóvel "${title}" (${location}). Gostaria de mais informações.`;
}
