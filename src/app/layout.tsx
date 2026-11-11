import type { Metadata } from 'next';
import { Cormorant_Garamond, Jost } from 'next/font/google';
import './globals.css';
import Header from '@/components/ui/Header';
import Footer from '@/components/ui/Footer';
import { CartProvider } from '@/context/CartContext';
import CartDrawer from '@/components/cart/CartDrawer';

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
  title: {
    default: 'CopyCat Hair Extensions — Premium Trade Supplier',
    template: '%s | CopyCat Hair Extensions',
  },
  description:
    'Professional-grade hair extensions for salons, stylists, and beauty professionals. Tape-in, weft, micro-ring, and clip-in extensions supplied wholesale.',
  keywords: [
    'hair extensions wholesale',
    'tape-in extensions',
    'hair extensions trade supplier',
    'salon hair extensions',
    'weft hair extensions',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_IE',
    siteName: 'CopyCat Hair Extensions',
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
      className={`${cormorant.variable} ${jost.variable}`}
    >
      <body className="flex flex-col min-h-screen">
        <CartProvider>
          <Header />
          <CartDrawer />
          <main className="flex-1">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
