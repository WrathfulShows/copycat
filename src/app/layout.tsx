import type { Metadata } from 'next';
import { Cormorant_Garamond, Jost } from 'next/font/google';
import './globals.css';
import Header from '@/components/ui/Header';
import Footer from '@/components/ui/Footer';
import { CartProvider } from '@/context/CartContext';
import CartDrawer from '@/components/cart/CartDrawer';
import ConsentProvider from '@/components/consent/ConsentProvider';
import CookieBanner from '@/components/consent/CookieBanner';
import Analytics from '@/components/analytics/Analytics';
import { SITE_URL } from '@/lib/config';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const jost = Jost({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-jost',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'CopyCat Hair Extensions — Premium Trade Supplier',
    template: '%s | CopyCat Hair Extensions',
  },
  description:
    'Trade wholesale supplier of human hair extensions (injection tapes, prebonds, genius wefts, sew-ins) and C & D curl lash trays for salons and stylists in Ireland and the UK.',
  keywords: [
    'hair extensions wholesale',
    'injection tape extensions',
    'genius weft',
    'prebond hair extensions',
    'sew in weft',
    'lash trays wholesale',
    'hair extensions trade supplier',
    'salon hair extensions ireland',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_IE',
    siteName: 'CopyCat Hair Extensions',
    url: '/',
    title: 'CopyCat Hair Extensions — Premium Trade Supplier',
    description:
      'Wholesale human hair extensions and lash trays for salons and stylists in Ireland and the UK.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CopyCat Hair Extensions — Premium Trade Supplier',
    description:
      'Wholesale human hair extensions and lash trays for salons and stylists in Ireland and the UK.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${cormorant.variable} ${jost.variable}`}
    >
      <body className="flex flex-col min-h-screen">
        <ConsentProvider>
          <CartProvider>
            <a href="#main-content" className="skip-link">
              Skip to content
            </a>
            <Header />
            <CartDrawer />
            <main id="main-content" tabIndex={-1} className="flex-1">
              {children}
            </main>
            <Footer />
            <CookieBanner />
            <Analytics />
          </CartProvider>
        </ConsentProvider>
      </body>
    </html>
  );
}
