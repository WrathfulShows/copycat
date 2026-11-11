'use client';

import React from 'react';
import { categories, CategoryId } from '@/data/products';

interface CategoryFilterProps {
  selected: CategoryId | 'all';
  onChange: (id: CategoryId | 'all') => void;
  counts: Partial<Record<CategoryId | 'all', number>>;
}

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  'tape-ins': (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 6h12M6 12h12M6 18h7" />
    </svg>
  ),
  'invisible-wefts': (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14" />
    </svg>
  ),
  'keratin-pre-bonds': (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  ),
  'clip-ins': (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 5.25a3 3 0 013 3m3 0a6 6 0 01-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499c.404-.404.527-1 .43-1.563A6 6 0 1121.75 8.25z" />
    </svg>
  ),
  'aftercare': (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
    </svg>
  ),
  'salon-tools': (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 11-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 004.486-6.336l-3.276 3.277a3.004 3.004 0 01-2.25-2.25l3.276-3.276a4.5 4.5 0 00-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085m-1.745 1.437L5.909 7.5H4.5L2.25 3.75l1.5-1.5L7.5 4.5v1.409l4.26 4.26m-1.745 1.437l1.745-1.437m6.615 8.206L15.75 15.75M4.867 19.125h.008v.008h-.008v-.008z" />
    </svg>
  ),
};

export default function CategoryFilter({ selected, onChange, counts }: CategoryFilterProps) {
  const allCount = counts['all'] ?? 0;

  return (
    <nav aria-label="Product categories" className="w-full">
      {/* Mobile: horizontal scroll */}
      <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide lg:flex-col lg:gap-1 lg:overflow-x-visible lg:pb-0">
        {/* All */}
        <button
          onClick={() => onChange('all')}
          aria-current={selected === 'all' ? 'page' : undefined}
          className={`
            group flex flex-shrink-0 items-center gap-2.5 rounded-sm px-4 py-2.5 text-left text-sm transition-all duration-200
            focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-700
            ${selected === 'all'
              ? 'bg-stone-900 text-amber-100 font-medium'
              : 'text-stone-600 hover:bg-stone-100 hover:text-stone-900'
            }
          `}
        >
          <svg className="h-4 w-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
          </svg>
          <span className="flex-1 font-display tracking-wide uppercase text-xs">All Products</span>
          <span className={`ml-auto rounded-full px-1.5 py-0.5 text-xs tabular-nums transition-colors ${selected === 'all' ? 'bg-amber-800/40 text-amber-200' : 'bg-stone-200 text-stone-500'}`}>
            {allCount}
          </span>
        </button>

        {/* Divider */}
        <div className="hidden lg:block my-2 h-px bg-stone-200" />

        {categories.map((cat) => {
          const isActive = selected === cat.id;
          const count = counts[cat.id] ?? 0;
          return (
            <button
              key={cat.id}
              onClick={() => onChange(cat.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`
                group flex flex-shrink-0 items-center gap-2.5 rounded-sm px-4 py-2.5 text-left text-sm transition-all duration-200
                focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-700
                ${isActive
                  ? 'bg-stone-900 text-amber-100 font-medium'
                  : 'text-stone-600 hover:bg-stone-100 hover:text-stone-900'
                }
              `}
            >
              <span className={`flex-shrink-0 transition-colors ${isActive ? 'text-amber-400' : 'text-stone-400 group-hover:text-stone-600'}`}>
                {CATEGORY_ICONS[cat.id]}
              </span>
              <span className="flex-1 font-display tracking-wide uppercase text-xs leading-tight">
                {cat.name}
              </span>
              {count > 0 && (
                <span className={`ml-auto rounded-full px-1.5 py-0.5 text-xs tabular-nums transition-colors ${isActive ? 'bg-amber-800/40 text-amber-200' : 'bg-stone-200 text-stone-500'}`}>
                  {count}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
