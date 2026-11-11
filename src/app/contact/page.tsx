'use client';

import { useState } from 'react';
import PageHero from '@/components/ui/PageHero';
import { SUPPORT_EMAIL, SUPPORT_PHONE, SUPPORT_PHONE_TEL } from '@/lib/config';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [salon, setSalon] = useState('');
  const [message, setMessage] = useState('');

  const subject = encodeURIComponent(`Website enquiry from ${name || 'a salon'}`);
  const body = encodeURIComponent(
    `Name: ${name}\nSalon: ${salon}\n\n${message}`
  );
  const mailto = `mailto:${SUPPORT_EMAIL}?subject=${subject}&body=${body}`;

  return (
    <div className="min-h-screen bg-ivory">
      <PageHero
        eyebrow="We're Here to Help"
        title="Contact Us"
        intro="Questions about shades, stock, trade accounts or an existing order? Email the team and we will reply within one working day."
      />

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h2 className="font-display text-2xl font-light text-ash-900">Send an enquiry</h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-ash-500">
              This form opens your email app with the details filled in. Nothing is stored on the
              website.
            </p>

            <form
              className="mt-8 space-y-5"
              onSubmit={(event) => {
                event.preventDefault();
                window.location.href = mailto;
              }}
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block text-[10px] font-semibold uppercase tracking-widest text-ash-500">
                    Your name
                  </span>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    className="w-full border border-mocha-200 bg-white px-4 py-3 text-sm text-ash-900 focus:border-ash-900 focus:outline-none"
                  />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-[10px] font-semibold uppercase tracking-widest text-ash-500">
                    Salon / business
                  </span>
                  <input
                    type="text"
                    value={salon}
                    onChange={(event) => setSalon(event.target.value)}
                    className="w-full border border-mocha-200 bg-white px-4 py-3 text-sm text-ash-900 focus:border-ash-900 focus:outline-none"
                  />
                </label>
              </div>

              <label className="block">
                <span className="mb-1.5 block text-[10px] font-semibold uppercase tracking-widest text-ash-500">
                  Message
                </span>
                <textarea
                  required
                  rows={6}
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  className="w-full border border-mocha-200 bg-white px-4 py-3 text-sm text-ash-900 focus:border-ash-900 focus:outline-none"
                />
              </label>

              <div className="flex flex-wrap items-center gap-4">
                <button type="submit" className="btn-primary">
                  Open Email Draft
                </button>
                <a href={`mailto:${SUPPORT_EMAIL}`} className="btn-ghost">
                  Or email directly
                </a>
              </div>
            </form>
          </div>

          <aside className="h-fit space-y-8 border border-mocha-200 bg-white p-8">
            <div>
              <h2 className="text-[10px] font-semibold uppercase tracking-widest text-ash-500">
                Trade team
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ash-700">
                <a href={`mailto:${SUPPORT_EMAIL}`} className="hover:text-mocha-600">
                  {SUPPORT_EMAIL}
                </a>
                <br />
                <a href={`tel:${SUPPORT_PHONE_TEL}`} className="hover:text-mocha-600">
                  {SUPPORT_PHONE}
                </a>
              </p>
            </div>
            <div>
              <h2 className="text-[10px] font-semibold uppercase tracking-widest text-ash-500">
                Opening hours
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ash-700">
                Monday to Friday, 9:00–17:00 Irish time.
                <br />
                Closed bank holidays.
              </p>
            </div>
            <div>
              <h2 className="text-[10px] font-semibold uppercase tracking-widest text-ash-500">
                Trade accounts
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ash-700">
                Applying for a trade account?
                <br />
                Email us from your business address with your salon name and qualification body.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
