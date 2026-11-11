/**
 * Cookie consent state, shared by the banner, the analytics loader and the
 * footer's "Cookie settings" control.
 *
 * Non-essential scripts are only allowed after the visitor chooses "all".
 * "Essential only" is a real choice, not a dismissal: analytics stays off.
 */

export const CONSENT_STORAGE_KEY = 'copycat-cookie-consent';

export type ConsentChoice = 'all' | 'essential';

const listeners = new Set<() => void>();

function readChoice(): ConsentChoice | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    return raw === 'all' || raw === 'essential' ? raw : null;
  } catch {
    return null;
  }
}

export function subscribeConsent(listener: () => void): () => void {
  listeners.add(listener);
  window.addEventListener('storage', listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener('storage', listener);
  };
}

export function getConsentSnapshot(): ConsentChoice | null {
  return readChoice();
}

export function getConsentServerSnapshot(): ConsentChoice | null {
  return null;
}

export function saveConsent(choice: ConsentChoice): void {
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, choice);
  } catch {
    // Private mode or blocked storage: the banner still closes for this session.
  }
  listeners.forEach((listener) => listener());
}
