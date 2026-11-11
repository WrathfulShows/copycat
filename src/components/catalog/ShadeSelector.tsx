'use client';

import React from 'react';
import { Shade, ShadeId, getShadeById, orderedShades } from '@/data/products';

interface ShadeSelectorProps {
  availableShades: ShadeId[];
  selectedShade: ShadeId | null;
  onChange: (shade: ShadeId) => void;
  compact?: boolean;
}

/** Perceived luminance < 0.5 means a dark swatch needing a light tick. */
function isDark(hex: string): boolean {
  const value = hex.replace('#', '');
  if (value.length !== 6) return true;
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(value.slice(i, i + 2), 16) / 255);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 0.5;
}

export default function ShadeSelector({
  availableShades,
  selectedShade,
  onChange,
  compact = false,
}: ShadeSelectorProps) {
  const shadesToShow = orderedShades(availableShades)
    .map((id) => getShadeById(id))
    .filter(Boolean) as Shade[];

  return (
    <div className={compact ? 'space-y-1.5' : 'space-y-2.5'}>
      {!compact && (
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-semibold uppercase tracking-widest text-ash-500">
            Shade
          </span>
          {selectedShade && (
            <span className="text-xs italic text-ash-600">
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
                relative rounded-full transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-mocha-600 focus-visible:ring-offset-2
                ${compact ? 'h-5 w-5' : 'h-6 w-6'}
                ${
                  isSelected
                    ? 'scale-110 ring-2 ring-mocha-700 ring-offset-2'
                    : 'ring-1 ring-inset ring-black/10 hover:scale-110 hover:ring-2 hover:ring-mocha-400 hover:ring-offset-1'
                }
              `}
              style={{ backgroundColor: shade.hex }}
            >
              {isSelected && (
                <span
                  className="absolute inset-0 flex items-center justify-center rounded-full"
                  aria-hidden="true"
                >
                  <svg className="h-2.5 w-2.5" viewBox="0 0 10 10" fill="none">
                    <path
                      d="M2 5.5L4 7.5L8 3"
                      stroke={isDark(shade.hex) ? 'rgba(255,255,255,0.9)' : 'rgba(0,0,0,0.7)'}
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
        <p className="text-xs leading-relaxed text-ash-500">
          {getShadeById(selectedShade)?.description}
        </p>
      )}
    </div>
  );
}
