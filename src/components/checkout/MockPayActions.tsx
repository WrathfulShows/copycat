'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';

export default function MockPayActions({
  orderId,
  token,
  total,
}: {
  orderId: string;
  token: string;
  total: string;
}) {
  const router = useRouter();
  const [busy, setBusy] = useState<'paid' | 'cancelled' | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function complete(outcome: 'paid' | 'cancelled') {
    setBusy(outcome);
    setError(null);
    try {
      const response = await fetch('/api/mock/complete', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderId, token, outcome }),
      });
      if (!response.ok) {
        const data = (await response.json()) as { error?: string };
        setError(data.error ?? 'Mock payment failed.');
        return;
      }
      router.push(`/checkout/success?order=${encodeURIComponent(orderId)}&token=${token}`);
    } catch {
      setError('Could not reach the mock endpoint.');
    } finally {
      setBusy(null);
    }
  }

  return (
    <div className="space-y-3">
      {error && <p className="text-xs text-red-700">{error}</p>}
      <button
        onClick={() => complete('paid')}
        disabled={busy !== null}
        className="btn-primary flex w-full items-center justify-center gap-2 disabled:opacity-60"
      >
        {busy === 'paid' && <Loader2 className="h-4 w-4 animate-spin" />}
        Simulate successful payment ({total})
      </button>
      <button
        onClick={() => complete('cancelled')}
        disabled={busy !== null}
        className="btn-secondary w-full disabled:opacity-60"
      >
        Simulate cancelled payment
      </button>
    </div>
  );
}
