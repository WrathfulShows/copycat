import type { Metadata } from 'next';
import CatalogView from '@/components/catalog/CatalogView';
import type { Department } from '@/data/products';

export const metadata: Metadata = {
  title: 'Trade Catalogue',
  description:
    'Wholesale hair extensions and lash trays for salons and stylists: injection tapes, prebonds, genius wefts, sew-ins, fairy, russian, classic and ezcurl lashes, plus salon tools and supplies. C & D curl, CPD-ready pricing in EUR.',
  alternates: { canonical: '/catalog' },
};

export default async function CatalogPage({
  searchParams,
}: {
  searchParams: Promise<{ department?: string }>;
}) {
  const { department } = await searchParams;
  const initialDepartment: Department | 'all' =
    department === 'lashes' || department === 'extensions' || department === 'accessories'
      ? department
      : 'all';

  return <CatalogView initialDepartment={initialDepartment} />;
}
