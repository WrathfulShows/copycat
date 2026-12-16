'use client';

import React from 'react';
import { categories, CategoryId, Department } from '@/data/products';

interface CategoryFilterProps {
  selectedCategory: CategoryId | 'all';
  selectedDepartment: Department | 'all';
  onSelectCategory: (id: CategoryId | 'all') => void;
  onSelectDepartment: (dept: Department | 'all') => void;
  counts: Partial<Record<CategoryId | 'all', number>>;
}

export default function CategoryFilter({
  selectedCategory,
  selectedDepartment,
  onSelectCategory,
  onSelectDepartment,
  counts,
}: CategoryFilterProps) {
  const extensionCategories = categories.filter((c) => c.department === 'extensions');
  const lashCategories = categories.filter((c) => c.department === 'lashes');
  const supplyCategories = categories.filter((c) => c.department === 'accessories');

  return (
    <aside aria-label="Catalogue filters" className="w-full space-y-8">
      {/* Department */}
      <div className="border-b border-mocha-200 pb-5">
        <h3 className="mb-3 text-[10px] font-semibold uppercase tracking-widest text-ash-500">
          Department
        </h3>
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'all' as const, label: 'All' },
            { id: 'extensions' as const, label: 'Hair' },
            { id: 'lashes' as const, label: 'Lashes' },
            { id: 'accessories' as const, label: 'Tools' },
          ].map((dept) => {
            const isSelected = selectedDepartment === dept.id;
            return (
              <button
                key={dept.id}
                onClick={() => {
                  onSelectDepartment(dept.id);
                  onSelectCategory('all');
                }}
                aria-pressed={isSelected}
                className={`px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-mocha-600 ${
                  isSelected
                    ? 'bg-ash-900 text-ivory'
                    : 'border border-mocha-200 text-ash-600 hover:border-mocha-400 hover:text-ash-900'
                }`}
              >
                {dept.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Hair extensions */}
      {(selectedDepartment === 'all' || selectedDepartment === 'extensions') && (
        <div className="space-y-2">
          <div className="flex items-baseline justify-between">
            <h4 className="text-[10px] font-semibold uppercase tracking-widest text-ash-900">
              Hair Extensions
            </h4>
            <span className="text-[9px] uppercase tracking-wider text-ash-400">Remy human</span>
          </div>
          <ul className="space-y-0.5">
            {extensionCategories.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              const count = counts[cat.id] ?? 0;
              return (
                <li key={cat.id}>
                  <button
                    onClick={() => onSelectCategory(cat.id)}
                    aria-pressed={isSelected}
                    className={`flex w-full items-center justify-between px-2.5 py-2 text-left text-xs transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-mocha-600 ${
                      isSelected
                        ? 'bg-mocha-700 font-medium text-ivory'
                        : 'text-ash-700 hover:bg-mocha-50 hover:text-ash-900'
                    }`}
                  >
                    <span>{cat.name}</span>
                    <span
                      className={`text-[10px] tabular-nums ${
                        isSelected ? 'text-mocha-200' : 'text-ash-400'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {/* Lashes */}
      {(selectedDepartment === 'all' || selectedDepartment === 'lashes') && (
        <div className="space-y-2">
          <div className="flex items-baseline justify-between">
            <h4 className="text-[10px] font-semibold uppercase tracking-widest text-ash-900">
              Eyelash Trays
            </h4>
            <span className="text-[9px] uppercase tracking-wider text-ash-400">C &amp; D curl</span>
          </div>
          <ul className="space-y-0.5">
            {lashCategories.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              const count = counts[cat.id] ?? 0;
              return (
                <li key={cat.id}>
                  <button
                    onClick={() => onSelectCategory(cat.id)}
                    aria-pressed={isSelected}
                    className={`flex w-full items-center justify-between px-2.5 py-2 text-left text-xs transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-mocha-600 ${
                      isSelected
                        ? 'bg-mocha-700 font-medium text-ivory'
                        : 'text-ash-700 hover:bg-mocha-50 hover:text-ash-900'
                    }`}
                  >
                    <span>{cat.name}</span>
                    <span
                      className={`text-[10px] tabular-nums ${
                        isSelected ? 'text-mocha-200' : 'text-ash-400'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {/* Tools & supplies */}
      {(selectedDepartment === 'all' || selectedDepartment === 'accessories') && (
        <div className="space-y-2">
          <div className="flex items-baseline justify-between">
            <h4 className="text-[10px] font-semibold uppercase tracking-widest text-ash-900">
              Tools &amp; Supplies
            </h4>
            <span className="text-[9px] uppercase tracking-wider text-ash-400">Salon essentials</span>
          </div>
          <ul className="space-y-0.5">
            {supplyCategories.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              const count = counts[cat.id] ?? 0;
              return (
                <li key={cat.id}>
                  <button
                    onClick={() => onSelectCategory(cat.id)}
                    aria-pressed={isSelected}
                    className={`flex w-full items-center justify-between px-2.5 py-2 text-left text-xs transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-mocha-600 ${
                      isSelected
                        ? 'bg-mocha-700 font-medium text-ivory'
                        : 'text-ash-700 hover:bg-mocha-50 hover:text-ash-900'
                    }`}
                  >
                    <span>{cat.name}</span>
                    <span
                      className={`text-[10px] tabular-nums ${
                        isSelected ? 'text-mocha-200' : 'text-ash-400'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {selectedCategory !== 'all' && (
        <button
          onClick={() => onSelectCategory('all')}
          className="w-full border border-mocha-300 py-2 text-center text-[11px] uppercase tracking-wider text-ash-600 transition-colors hover:border-ash-900 hover:text-ash-900 focus:outline-none focus-visible:ring-1 focus-visible:ring-mocha-600"
        >
          View All Products
        </button>
      )}
    </aside>
  );
}
