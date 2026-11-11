'use client';

import { useConsent } from './ConsentProvider';

export default function CookieSettingsButton() {
  const { reopen } = useConsent();

  return (
    <button
      type="button"
      onClick={reopen}
      className="font-body text-xs tracking-wide text-ash-600 underline-offset-2 hover:text-ivory hover:underline"
    >
      Cookie settings
    </button>
  );
}
