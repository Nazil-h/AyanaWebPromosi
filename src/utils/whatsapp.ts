export function createWhatsAppLink(number: string, message: string): string | null {
  if (!/^62\d{8,13}$/.test(number)) return null;

  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
