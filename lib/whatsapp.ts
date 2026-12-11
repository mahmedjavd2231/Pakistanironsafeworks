import siteConfig from '@/content/site.json';

export function getWhatsAppUrl(customMessage?: string): string {
  const number = siteConfig.whatsappNumber || '923002224060';
  const defaultMessage = "Assalam o Alaikum, I'd like a quote from Pakistan Iron Safe Works.";
  const text = encodeURIComponent(customMessage || defaultMessage);
  return `https://wa.me/${number}?text=${text}`;
}

export function getProductWhatsAppUrl(productName: string, productUrl?: string): string {
  const urlPart = productUrl ? ` (${productUrl})` : '';
  const message = `Assalam o Alaikum, I am interested in "${productName}"${urlPart}. Please share price and specifications.`;
  return getWhatsAppUrl(message);
}

