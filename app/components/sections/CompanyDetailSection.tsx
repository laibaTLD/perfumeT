'use client';

import React, { useMemo, memo, useRef, useEffect } from 'react';
import { Page } from '@/app/lib/types';
import { TiptapRenderer } from '@/app/components/ui/TiptapRenderer';
import { cn, getImageSrc } from '@/app/lib/utils';
import { useThemeColors, useThemeFonts } from '@/app/hooks/useTheme';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface CompanyDetailSectionProps {
  companyDetailSection: Page['companyDetailSection'];
  className?: string;
}

export const CompanyDetailSection: React.FC<CompanyDetailSectionProps> = memo(({ companyDetailSection, className }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const themeColors = useThemeColors();
  const themeFonts = useThemeFonts();

  useEffect(() => {
    if (!companyDetailSection?.enabled || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray('.mosaic-item');
      
      items.forEach((item: any, i: number) => {
        // Staggered vertical parallax based on index
        const speed = i % 2 === 0 ? -40 : 40;
        
        gsap.fromTo(item, 
          { y: speed },
          { 
            y: -speed, 
            ease: "none",
            scrollTrigger: {
              trigger: item,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            }
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [companyDetailSection]);

  if (!companyDetailSection?.enabled) return null;

  const details = companyDetailSection.details || [];

  const getImageUrl = (image: any) => {
    if (!image) return null;
    const img = image as any;
    const imagePath = typeof img === 'object' && img !== null ? img.url || img.src : img;
    return imagePath ? getImageSrc(imagePath) : null;
  };

  return (
    <section
      ref={sectionRef}
      className={cn('relative w-full py-32 md:py-48 overflow-hidden', className)}
      style={{ backgroundColor: themeColors.pageBackground }}
    >
      {/* Background Kinetic Text (Subtle context) */}
      <div className="absolute top-20 left-0 w-full flex overflow-hidden opacity-[0.03] pointer-events-none select-none">
        <h2 className="text-[25vw] font-black whitespace-nowrap leading-none uppercase italic" style={{ fontFamily: themeFonts.heading, color: themeColors.mainText }}>
            <TiptapRenderer content={companyDetailSection.title} as="inline" />
        </h2>
      </div>

      <div className="relative max-w-[1600px] mx-auto px-6 md:px-12">
        {/* Header: Offset and Minimal */}
        <div className="mb-32 lg:mb-48 flex flex-col md:flex-row items-baseline gap-12">
          <div className="w-full md:w-2/3">
            <span className="text-[10px] tracking-[0.5em] uppercase opacity-40 mb-6 block" style={{ color: themeColors.mainText }}>
              About
            </span>
            <h2 className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter leading-[0.85]" style={{ fontFamily: themeFonts.heading, color: themeColors.mainText }}>
              <TiptapRenderer content={companyDetailSection.title} as="inline" />
            </h2>
          </div>
          <div 
            className="w-full md:w-1/3 md:pl-12 border-l"
            style={{ borderColor: `${themeColors.mainText}10` }}
          >
             <div className="text-lg md:text-xl font-light leading-relaxed opacity-60" style={{ color: themeColors.mainText }}>
                <TiptapRenderer content={companyDetailSection.description} />
             </div>
          </div>
        </div>

        {/* The Mosaic: Staggered Floating Elements */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-32 gap-x-12 lg:gap-x-20">
          {details.map((detail, idx) => {
            const imageUrl = getImageUrl(detail.image);
            const title = detail.title || detail.label;
            const description = detail.description || detail.value;

            return (
              <div
                key={idx}
                className={cn(
                  "mosaic-item relative group",
                  idx % 2 !== 0 ? "lg:mt-32" : "" // Visual stagger
                )}
              >
                {/* Visual Element: Image with unique masking */}
                {imageUrl && (
                  <div 
                    className="relative mb-12 aspect-[4/5] overflow-hidden transition-shadow duration-700"
                    style={{ backgroundColor: themeColors.sectionBackground }}
                  >
                    <img
                      src={imageUrl}
                      alt={detail.image?.altText || ''}
                      className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-expo"
                    />
                    {/* Index Overlay */}
                    <span className="absolute bottom-6 right-6 text-6xl font-black italic opacity-20 group-hover:opacity-10" style={{ color: themeColors.mainText }}>
                        0{idx + 1}
                    </span>
                  </div>
                )}

                {/* Content: Minimalist and Clean */}
                <div className="relative">
                  {detail.label && (
                    <div className="flex items-center gap-4 mb-4">
                        <div className="h-[1px] w-8 bg-current opacity-30" style={{ color: themeColors.primaryButton }} />
                        <span className="text-[10px] font-bold tracking-[0.3em] uppercase opacity-50" style={{ color: themeColors.mainText }}>
                            {detail.label}
                        </span>
                    </div>
                  )}

                  {title && (
                    <h3 className="text-3xl md:text-4xl font-semibold tracking-tight mb-6" style={{ fontFamily: themeFonts.heading, color: themeColors.mainText }}>
                      <TiptapRenderer content={title} as="inline" />
                    </h3>
                  )}

                  {description && (
                    <div className="text-base md:text-lg font-light leading-relaxed opacity-50 max-w-sm" style={{ color: themeColors.mainText }}>
                      <TiptapRenderer content={description} />
                    </div>
                  )}
                  
                  {/* Decorative Anchor Detail */}
                  <div className="mt-8 h-[2px] w-0 group-hover:w-full transition-all duration-700 origin-left" style={{ backgroundColor: themeColors.primaryButton }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
});

CompanyDetailSection.displayName = 'CompanyDetailSection';

export default CompanyDetailSection;