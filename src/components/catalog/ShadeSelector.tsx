'use client';

import React from 'react';
import { Shade, ShadeId, getShadeById } from '@/data/products';

interface ShadeSelectorProps {
  availableShades: ShadeId[];
  selectedShade: ShadeId | null;
  onChange: (shade: ShadeId) => void;
  compact?: boolean;
}

export default function ShadeSelector({
  availableShades,
  selectedShade,
  onChange,
  compact = false,
}: ShadeSelectorProps) {
  const shadesToShow = availableShades
    .map((id) => getShadeById(id))
    .filter(Boolean) as Shade[];

  return (
    <div className={compact ? 'space-y-1.5' : 'space-y-2.5'}>
      {!compact && (
        <div className="flex items-center justify-between">
          <span className="font-display text-xs uppercase tracking-widest text-stone-500">
            Shade
          </span>
          {selectedShade && (
            <span className="text-xs text-stone-600 italic">
              {getShadeById(selectedShade)?.name}
            </span>
          )}
        </div>
      )}

      <div className={`flex flex-wrap ${compact ? 'gap-1.5' : 'gap-2'}`}>
        {shadesToShow.map((shade) => {
          const isSelected = selectedShade === shade.id;
          return (
            <button
              key={shade.id}
              onClick={() => onChange(shade.id)}
              title={shade.name}
              aria-label={`Select shade: ${shade.name}`}
              aria-pressed={isSelected}
              className={`
                relative rounded-full transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-amber-700
                ${compact ? 'h-5 w-5' : 'h-6 w-6'}
                ${isSelected
                  ? 'ring-2 ring-offset-2 ring-amber-800 scale-110'
                  : 'ring-1 ring-inset ring-black/10 hover:scale-110 hover:ring-2 hover:ring-offset-1 hover:ring-amber-600'
                }
              `}
              style={{ backgroundColor: shade.hex }}
            >
              {isSelected && (
                <span
                  className="absolute inset-0 flex items-center justify-center rounded-full"
                  aria-hidden="true"
                >
                  {/* tick — white for dark shades, dark for light shades */}
                  <svg
                    className="h-2.5 w-2.5"
                    viewBox="0 0 10 10"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M2 5.5L4 7.5L8 3"
                      stroke={
                        shade.hex < '#888888'
                          ? 'rgba(255,255,255,0.9)'
                          : 'rgba(0,0,0,0.7)'
                      }
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              )}
            </button>
          );
        })}
      </div>

      {!compact && selectedShade && (
        <p className="text-xs text-stone-500 leading-relaxed">
          {getShadeById(selectedShade)?.description}
        </p>
      )}
    </div>
  );
}
