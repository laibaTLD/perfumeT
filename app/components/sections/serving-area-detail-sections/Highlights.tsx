'use client';

import React from 'react';
import { TiptapRenderer } from '@/app/components/ui/TiptapRenderer';
import { cn } from '@/app/lib/utils';
import { useThemeColors, useThemeFonts } from '@/app/hooks/useTheme';

export const Highlights: React.FC<{ highlights: any; className?: string }> = ({ highlights, className }) => {
  const themeColors = useThemeColors();
  const themeFonts = useThemeFonts();
  const items = (highlights.items || highlights.highlights || []).slice(0, 4);

  if (!items.length) return null;

  return (
    <section className={cn('py-32', className)} style={{ backgroundColor: themeColors.pageBackground }}>
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          <div className="lg:col-span-4">
            <span 
              className="text-[9px] tracking-[0.6em] uppercase font-bold opacity-40 mb-8 block"
              style={{ color: themeColors.mainText }}
            >
              Highlights
            </span>
            <h2 
              className="text-4xl font-extralight tracking-tighter leading-none"
              style={{ fontFamily: themeFonts.heading, color: themeColors.mainText }}
            >
              <TiptapRenderer content={highlights.title} />
            </h2>
          </div>

          <div className="lg:col-span-8">
            <div 
              className="grid grid-cols-1 md:grid-cols-2 gap-px"
              style={{ backgroundColor: `${themeColors.mainText}10` }}
            >
              {items.map((item: any, i: number) => (
                <div 
                  key={i} 
                  className="p-12 space-y-4 transition-colors"
                  style={{ backgroundColor: themeColors.pageBackground }}
                >
                  <div 
                    className="text-5xl font-extralight tracking-tighter" 
                    style={{ color: themeColors.primaryButton }}
                  >
                    {item.price || item.counter || '—'}
                  </div>
                  <div className="space-y-1">
                    <h4 
                      className="text-[10px] tracking-[0.3em] uppercase font-bold"
                      style={{ color: themeColors.mainText }}
                    >
                      <TiptapRenderer content={item.title} as="inline" />
                    </h4>
                    <div 
                      className="text-xs uppercase tracking-widest leading-relaxed"
                      style={{ color: themeColors.lightPrimaryText, opacity: 0.5 }}
                    >
                      <TiptapRenderer content={item.description} as="inline" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};