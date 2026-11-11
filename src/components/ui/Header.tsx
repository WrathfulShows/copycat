'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ShoppingBag, Menu, X, User, Search, ChevronDown } from 'lucide-react';
import { useCart } from '@/context/CartContext';

const NAV_LINKS = [
  {
    label: 'Extensions',
    href: '/catalog',
    submenu: [
      { label: 'Tape-In', href: '/catalog/tape-in' },
      { label: 'Weft / Weave', href: '/catalog/weft' },
      { label: 'Micro-Ring', href: '/catalog/micro-ring' },
      { label: 'Clip-In', href: '/catalog/clip-in' },
      { label: 'Pre-Bonded', href: '/catalog/pre-bonded' },
    ],
  },
  { label: 'Accessories', href: '/catalog/accessories' },
  { label: 'Colour Match', href: '/colour-match' },
  { label: 'Trade Account', href: '/trade-account' },
  { label: 'About', href: '/about' },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const { itemCount, openCart } = useCart();

  return (
    <>
      {/* Announcement bar */}
      <div className="announcement-bar">
        Free delivery on trade orders over €150 &nbsp;·&nbsp; New autumn lengths now in stock
      </div>

      <header className="site-header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">

            {/* Mobile menu toggle */}
            <button
              className="md:hidden p-2 text-ash-700 hover:text-ash-900 transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>

            {/* Logo */}
            <Link href="/" className="header-logo absolute left-1/2 -translate-x-1/2 md:static md:translate-x-0 whitespace-nowrap">
              Copy<span>Cat</span>
              <span className="block md:inline text-xs font-body font-light tracking-widest2 text-ash-500 ml-0 md:ml-2 uppercase">
                Hair Extensions
              </span>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-8" role="navigation">
              {NAV_LINKS.map((link) => (
                <div
                  key={link.label}
                  className="relative group"
                  onMouseEnter={() => link.submenu && setOpenDropdown(link.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <Link
                    href={link.href}
                    className={`nav-link flex items-center gap-1 ${
                      link.submenu ? 'pr-1' : ''
                    }`}
                  >
                    {link.label}
                    {link.submenu && (
                      <ChevronDown
                        size={12}
                        className="transition-transform group-hover:rotate-180"
                      />
                    )}
                  </Link>

                  {/* Dropdown */}
                  {link.submenu && openDropdown === link.label && (
                    <div className="absolute top-full left-0 mt-2 w-44 bg-ivory shadow-lg border border-mocha-200 py-2 z-50">
                      {link.submenu.map((sub) => (
                        <Link
                          key={sub.label}
                          href={sub.href}
                          className="block px-5 py-2.5 nav-link text-xs"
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
            <div className="flex items-center gap-4">
              <button
                className="p-2 text-ash-600 hover:text-ash-900 transition-colors"
                aria-label="Search"
              >
                <Search size={18} />
              </button>
              <Link
                href="/account"
                className="hidden md:block p-2 text-ash-600 hover:text-ash-900 transition-colors"
                aria-label="My Account"
              >
                <User size={18} />
              </Link>
              <button
                className="relative p-2 text-ash-600 hover:text-ash-900 transition-colors"
                onClick={openCart}
                aria-label={`Cart (${itemCount} item${itemCount !== 1 ? 's' : ''})`}
              >
                <ShoppingBag size={18} />
                {itemCount > 0 && (
                  <span className="cart-badge">{itemCount}</span>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile nav drawer */}
        {mobileOpen && (
          <div className="md:hidden border-t border-mocha-200 bg-ivory px-4 py-6 space-y-4">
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
                  <div className="pl-4 space-y-2 mt-2">
                    {link.submenu.map((sub) => (
                      <Link
                        key={sub.label}
                        href={sub.href}
                        className="block text-xs text-ash-500 tracking-widest font-body py-1 hover:text-mocha-500 transition-colors"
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
