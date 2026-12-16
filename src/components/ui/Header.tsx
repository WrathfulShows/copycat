'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ShoppingBag, Menu, X, User } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { categories } from '@/data/products';

const extensionLinks = categories
  .filter((c) => c.department === 'extensions')
  .map((c) => ({ label: c.name, href: `/catalog/${c.id}` }));

const lashLinks = categories
  .filter((c) => c.department === 'lashes')
  .map((c) => ({ label: c.name, href: `/catalog/${c.id}` }));

const supplyLinks = categories
  .filter((c) => c.department === 'accessories')
  .map((c) => ({ label: c.name, href: `/catalog/${c.id}` }));

const NAV_LINKS = [
  { label: 'Hair Extensions', href: '/catalog', submenu: extensionLinks },
  { label: 'Lashes', href: '/catalog?department=lashes', submenu: lashLinks },
  { label: 'Tools & Supplies', href: '/catalog?department=accessories', submenu: supplyLinks },
  { label: 'Colour Match', href: '/colour-match' },
  { label: 'Trade Account', href: '/trade-account' },
  { label: 'About', href: '/about' },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const { itemCount, isOpen: cartOpen, openCart } = useCart();

  // Escape closes the mobile menu, matching the desktop expectations.
  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <>
      {/* Announcement bar */}
      <div className="announcement-bar">
        Free delivery on trade orders over €150 &nbsp;·&nbsp; Ireland &amp; UK wholesale
      </div>

      <header className="site-header">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between md:h-20">
            {/* Mobile menu toggle */}
            <button
              className="p-2 text-ash-700 transition-colors hover:text-ash-900 xl:hidden"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>

            {/* Logo */}
            <Link
              href="/"
              className="header-logo absolute left-1/2 -translate-x-1/2 whitespace-nowrap xl:static xl:translate-x-0"
            >
              Copy<span>Cat</span>
              <span className="ml-0 block text-xs font-light uppercase tracking-widest2 text-ash-500 xl:ml-2 xl:inline">
                Hair Extensions
              </span>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden items-center gap-3 xl:flex xl:gap-5 2xl:gap-7" aria-label="Main">
              {NAV_LINKS.map((link) => (
                <div
                  key={link.label}
                  className="group relative"
                  onMouseEnter={() => link.submenu && setOpenDropdown(link.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <Link
                    href={link.href}
                    className={`nav-link flex items-center gap-1 whitespace-nowrap ${link.submenu ? 'pr-1' : ''}`}
                  >
                    {link.label}
                  </Link>

                  {link.submenu && openDropdown === link.label && (
                    <div className="absolute left-0 top-full z-50 mt-2 w-60 border border-mocha-200 bg-ivory py-2 shadow-lg">
                      {link.submenu.map((sub) => (
                        <Link
                          key={sub.label}
                          href={sub.href}
                          className="nav-link block px-5 py-2.5"
                          onClick={() => setOpenDropdown(null)}
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </nav>

            {/* Icons */}
            <div className="flex items-center gap-3">
              <Link
                href="/trade-account"
                className="hidden p-2 text-ash-600 transition-colors hover:text-ash-900 xl:block"
                aria-label="Trade account"
              >
                <User size={18} />
              </Link>
              <button
                className="relative p-2 text-ash-600 transition-colors hover:text-ash-900"
                onClick={openCart}
                aria-label={`Bag (${itemCount} item${itemCount !== 1 ? 's' : ''})`}
                aria-expanded={cartOpen}
                aria-controls="cart-drawer"
                aria-haspopup="dialog"
              >
                <ShoppingBag size={18} />
                {itemCount > 0 && <span className="cart-badge">{itemCount}</span>}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile nav drawer */}
        {mobileOpen && (
          <div className="space-y-4 border-t border-mocha-200 bg-ivory px-4 py-6 xl:hidden">
            {NAV_LINKS.map((link) => (
              <div key={link.label}>
                <Link
                  href={link.href}
                  className="nav-link block py-2"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </Link>
                {link.submenu && (
                  <div className="mt-2 space-y-2 pl-4">
                    {link.submenu.map((sub) => (
                      <Link
                        key={sub.label}
                        href={sub.href}
                        className="block py-1 font-body text-xs tracking-widest text-ash-500 transition-colors hover:text-mocha-500"
                        onClick={() => setMobileOpen(false)}
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </header>
    </>
  );
}
