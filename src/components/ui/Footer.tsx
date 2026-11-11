import Link from 'next/link';
import { Instagram, Facebook, Mail, Phone } from 'lucide-react';

const FOOTER_LINKS = {
  Shop: [
    { label: 'Tape-In Extensions', href: '/catalog/tape-in' },
    { label: 'Weft / Weave', href: '/catalog/weft' },
    { label: 'Micro-Ring', href: '/catalog/micro-ring' },
    { label: 'Clip-In', href: '/catalog/clip-in' },
    { label: 'Accessories', href: '/catalog/accessories' },
  ],
  'Trade Account': [
    { label: 'Apply for Trade Account', href: '/trade-account' },
    { label: 'Trade Pricing', href: '/trade-pricing' },
    { label: 'Education & Training', href: '/education' },
    { label: 'Colour Matching', href: '/colour-match' },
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
      {/* Top band */}
      <div className="border-b border-ash-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">

            {/* Brand column */}
            <div className="lg:col-span-2 space-y-5">
              <span className="font-display text-2xl text-ivory tracking-widest font-semibold" style={{letterSpacing:'0.15em'}}>
                Copy<span className="text-mocha-400">Cat</span>
              </span>
              <p className="text-ash-400 text-sm font-body font-light leading-relaxed max-w-xs">
                Professional hair extensions supplied wholesale to salons,
                stylists, and beauty professionals across Ireland &amp; the UK.
              </p>
              <div className="space-y-2">
                <a href="mailto:trade@copycathair.ie" className="flex items-center gap-2 text-ash-400 hover:text-ivory text-sm font-body transition-colors">
                  <Mail size={14} /> trade@copycathair.ie
                </a>
                <a href="tel:+35312345678" className="flex items-center gap-2 text-ash-400 hover:text-ivory text-sm font-body transition-colors">
                  <Phone size={14} /> +353 1 234 5678
                </a>
              </div>
              <div className="flex items-center gap-4 pt-2">
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"
                   className="text-ash-500 hover:text-ivory transition-colors" aria-label="Instagram">
                  <Instagram size={18} />
                </a>
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"
                   className="text-ash-500 hover:text-ivory transition-colors" aria-label="Facebook">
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
                    <li key={link.label}>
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

      {/* Bottom bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-ash-600 text-xs font-body tracking-wide">
          &copy; {new Date().getFullYear()} CopyCat Hair Extensions. All rights reserved.
        </p>
        <p className="text-ash-700 text-xs font-body tracking-widest uppercase">
          Professional Trade Only
        </p>
      </div>
    </footer>
  );
}
