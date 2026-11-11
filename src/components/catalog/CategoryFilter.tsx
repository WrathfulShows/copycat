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

  return (
    <aside aria-label="Catalog filters" className="w-full space-y-8">
      {/* Department Tabs */}
      <div className="border-b border-stone-200 pb-4">
        <h3 className="text-xs font-semibold tracking-widest uppercase text-stone-400 mb-3">
          Department
        </h3>
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'all' as const, label: 'All Collections' },
            { id: 'extensions' as const, label: 'Hair Extensions' },
            { id: 'lashes' as const, label: 'Eyelash Trays' },
          ].map((dept) => {
            const isSelected = selectedDepartment === dept.id;
            return (
              <button
                key={dept.id}
                onClick={() => {
                  onSelectDepartment(dept.id);
                  onSelectCategory('all');
                }}
                className={`px-3.5 py-1.5 text-xs font-semibold tracking-wider uppercase transition-all ${
                  isSelected
                    ? 'bg-stone-900 text-amber-100'
                    : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                }`}
              >
                {dept.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Hair Extensions Categories */}
      {(selectedDepartment === 'all' || selectedDepartment === 'extensions') && (
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-semibold tracking-widest uppercase text-stone-900">
              Hair Extensions
            </h4>
            <span className="text-[10px] text-stone-400 font-mono">
              100% Remy Human Hair
            </span>
          </div>
          <div className="space-y-1">
            {extensionCategories.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              const count = counts[cat.id] ?? 0;
              return (
                <button
                  key={cat.id}
                  onClick={() => onSelectCategory(cat.id)}
                  className={`w-full flex items-center justify-between px-3 py-2 text-xs transition-all text-left ${
                    isSelected
                      ? 'bg-amber-950 text-amber-100 font-medium'
                      : 'text-stone-700 hover:bg-stone-100'
                  }`}
                >
                  <span>{cat.name}</span>
                  <span className={`text-[10px] font-mono ${isSelected ? 'text-amber-200' : 'text-stone-400'}`}>
                    ({count})
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Eyelashes Categories */}
      {(selectedDepartment === 'all' || selectedDepartment === 'lashes') && (
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-semibold tracking-widest uppercase text-stone-900">
              Eyelash Trays
            </h4>
            <span className="text-[10px] text-stone-400 font-mono">
              C &amp; D Curl
            </span>
          </div>
          <div className="space-y-1">
            {lashCategories.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              const count = counts[cat.id] ?? 0;
              return (
                <button
                  key={cat.id}
                  onClick={() => onSelectCategory(cat.id)}
                  className={`w-full flex items-center justify-between px-3 py-2 text-xs transition-all text-left ${
                    isSelected
                      ? 'bg-stone-900 text-amber-100 font-medium'
                      : 'text-stone-700 hover:bg-stone-100'
                  }`}
                >
                  <span>{cat.name}</span>
                  <span className={`text-[10px] font-mono ${isSelected ? 'text-amber-200' : 'text-stone-400'}`}>
                    ({count})
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Reset Filter Button */}
      {selectedCategory !== 'all' && (
        <button
          onClick={() => onSelectCategory('all')}
          className="w-full py-2 text-center text-xs tracking-wider uppercase border border-stone-300 text-stone-600 hover:border-stone-900 transition-colors"
        >
          View All Products
        </button>
      )}
    </aside>
  );
}
