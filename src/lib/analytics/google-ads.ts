/**
 * Google Ads Conversion Tracking Helper
 * Measurement ID: AW-18548324491
 * Conversion Action: Purchase (AW-18548324491/5IzZCJ7myK8dEIvxw4xF)
 */

declare global {
  interface Window {
    dataLayer: any[];
    gtag?: (...args: any[]) => void;
  }
}

export const GOOGLE_ADS_ID = 'AW-18548324491';
export const PURCHASE_CONVERSION_SEND_TO = 'AW-18548324491/5IzZCJ7myK8dEIvxw4xF';

const firedTransactions = new Set<string>();

/**
 * Fires the Google Ads Purchase conversion event.
 * Automatically deduplicates by transaction_id in the current session.
 */
export function trackGoogleAdsPurchase(transactionId: string, value?: number, currency = 'NGN') {
  if (typeof window === 'undefined') return;

  const cleanTxId = (transactionId || '').trim();
  if (cleanTxId) {
    if (firedTransactions.has(cleanTxId)) {
      return;
    }
    // Also check session storage to avoid duplicate firing across tab reloads
    try {
      const storageKey = `gads_conv_${cleanTxId}`;
      if (sessionStorage.getItem(storageKey)) {
        return;
      }
      sessionStorage.setItem(storageKey, '1');
    } catch {
      // Ignore sessionStorage errors in restricted environments
    }
    firedTransactions.add(cleanTxId);
  }

  const payload: Record<string, any> = {
    send_to: PURCHASE_CONVERSION_SEND_TO,
    transaction_id: cleanTxId,
  };

  if (typeof value === 'number' && !isNaN(value) && value > 0) {
    payload.value = value;
    payload.currency = currency;
  }

  if (typeof window.gtag === 'function') {
    window.gtag('event', 'conversion', payload);
  } else {
    // If gtag is still loading, push directly to dataLayer
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(['event', 'conversion', payload]);
  }
}
