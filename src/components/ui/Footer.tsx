import Link from 'next/link';
import CookieSettingsButton from '@/components/consent/CookieSettingsButton';
import { SUPPORT_EMAIL, SUPPORT_PHONE, SUPPORT_PHONE_TEL } from '@/lib/config';
import { Instagram, Facebook, Mail, Phone } from 'lucide-react';
import { categories } from '@/data/products';

const hairLinks = categories
  .filter((c) => c.department === 'extensions')
  .map((c) => ({ label: c.name, href: `/catalog/${c.id}` }));

const lashLinks = categories
  .filter((c) => c.department === 'lashes')
  .map((c) => ({ label: c.name, href: `/catalog/${c.id}` }));

const supplyLinks = categories
  .filter((c) => c.department === 'accessories')
  .map((c) => ({ label: c.name, href: `/catalog/${c.id}` }));

const FOOTER_LINKS: Record<string, { label: string; href: string }[]> = {
  Shop: [...hairLinks, ...lashLinks, ...supplyLinks],
  'Trade Account': [
    { label: 'Apply for Trade Account', href: '/trade-account' },
    { label: 'Colour Matching', href: '/colour-match' },
    { label: 'About CopyCat', href: '/about' },
  ],
  Support: [
    { label: 'Contact Us', href: '/contact' },
    { label: 'Delivery & Returns', href: '/delivery' },
    { label: 'FAQ', href: '/faq' },
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms & Conditions', href: '/terms' },
  ],
};

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="border-b border-ash-800">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-5">
            {/* Brand column */}
            <div className="space-y-5 lg:col-span-2">
              <span
                className="font-display text-2xl font-semibold tracking-widest text-ivory"
                style={{ letterSpacing: '0.15em' }}
              >
                Copy<span className="text-mocha-400">Cat</span>
              </span>
              <p className="max-w-xs font-body text-sm font-light leading-relaxed text-ash-400">
                Professional hair extensions and lash trays supplied wholesale to salons, stylists
                and beauty professionals across Ireland &amp; the UK.
              </p>
              <div className="space-y-2">
                <a
                  href={`mailto:${SUPPORT_EMAIL}`}
                  className="flex items-center gap-2 font-body text-sm text-ash-400 transition-colors hover:text-ivory"
                >
                  <Mail size={14} /> {SUPPORT_EMAIL}
                </a>
                <a
                  href={`tel:${SUPPORT_PHONE_TEL}`}
                  className="flex items-center gap-2 font-body text-sm text-ash-400 transition-colors hover:text-ivory"
                >
                  <Phone size={14} /> {SUPPORT_PHONE}
                </a>
              </div>
              <div className="flex items-center gap-4 pt-2">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ash-500 transition-colors hover:text-ivory"
                  aria-label="CopyCat on Instagram"
                >
                  <Instagram size={18} />
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ash-500 transition-colors hover:text-ivory"
                  aria-label="CopyCat on Facebook"
                >
                  <Facebook size={18} />
                </a>
              </div>
            </div>

            {/* Nav columns */}
            {Object.entries(FOOTER_LINKS).map(([heading, links]) => (
              <div key={heading}>
                <h3 className="footer-heading">{heading}</h3>
                <ul className="space-y-2">
                  {links.map((link) => (
                    <li key={`${heading}-${link.label}`}>
                      <Link href={link.href} className="footer-link">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-6 sm:flex-row sm:px-6 lg:px-8">
        <p className="font-body text-xs tracking-wide text-ash-600">
          &copy; {new Date().getFullYear()} CopyCat Hair Extensions. All rights reserved.
        </p>
        <div className="flex items-center gap-4">
          <CookieSettingsButton />
          <p className="font-body text-xs uppercase tracking-widest text-ash-700">
            Professional Trade Only
          </p>
        </div>
      </div>
    </footer>
  );
}
