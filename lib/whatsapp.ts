import siteConfig from '@/content/site.json';

export function getWhatsAppUrl(customMessage?: string): string {
  const number = siteConfig.whatsappNumber || '923333814911';
  const defaultMessage = "Assalam o Alaikum, I'd like a quote from Pakistan Iron Safe Works.";
  const text = encodeURIComponent(customMessage || defaultMessage);
  return `https://wa.me/${number}?text=${text}`;
}

export function getProductWhatsAppUrl(productName: string, productUrl?: string): string {
  const urlPart = productUrl ? ` (${productUrl})` : '';
  const message = `Assalam o Alaikum, I am interested in "${productName}"${urlPart}. Please share price and specifications.`;
  return getWhatsAppUrl(message);
}

export function getCustomSafeWhatsAppUrl(params: {
  type: string;
  height: number | string;
  width: number | string;
  depth: number | string;
  unit: string;
  shelves: number | string;
  lock: string;
  color?: string;
}): string {
  const message = `Assalam o Alaikum, Custom order inquiry:
- Item: ${params.type}
- Dimensions: H ${params.height} × W ${params.width} × D ${params.depth} ${params.unit}
- Internal Shelves: ${params.shelves}
- Preferred Lock: ${params.lock}${params.color ? `\n- Finish: ${params.color}` : ''}
Please provide an estimated quotation and lead time.`;
  return getWhatsAppUrl(message);
}
