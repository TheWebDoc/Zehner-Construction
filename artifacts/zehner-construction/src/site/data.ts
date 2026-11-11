import { QuoteRequestInputService } from '@workspace/api-client-react';
export const IMG = (n: string) => `${import.meta.env.BASE_URL}images/${n}`;
export const PHONE = '(778) 392-6341';
export const TEL = 'tel:+17783926341';
export const SERVICES = Object.values(QuoteRequestInputService);
export type Service = (typeof SERVICES)[number];
export function requestQuote(service?: Service) {
  window.dispatchEvent(new CustomEvent('zehner:quote', { detail: service }));
}
