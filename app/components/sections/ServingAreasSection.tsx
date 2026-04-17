'use client';

import React, { useMemo, useEffect, useRef, useState } from 'react';
import { cn } from '@/app/lib/utils';
import { useThemeColors, useThemeFonts } from '@/app/hooks/useTheme';
import { useWebBuilder } from '@/app/providers/WebBuilderProvider';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface ServingAreasSectionProps {
  enabled?: boolean;
  title?: string;
  description?: string;
  className?: string;
  serviceSlug?: string;
}

export const ServingAreasSection: React.FC<ServingAreasSectionProps> = ({
  enabled = true,
  title,
  description,
  className,
  serviceSlug = '',
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [hoveredArea, setHoveredArea] = useState<string | null>(null);
  const themeColors = useThemeColors();
  const themeFonts = useThemeFonts();
  const { site, services } = useWebBuilder();

  const areas = useMemo(() => {
    console.log('ServingAreas - site.serviceAreas:', site?.serviceAreas);
    console.log('ServingAreas - services:', services);
    if (site?.serviceAreas && Array.isArray(site.serviceAreas) && site.serviceAreas.length > 0) {
      return site.serviceAreas.filter(Boolean);
    }
    if (services && Array.isArray(services) && services.length > 0) {
      const serviceAreas = services
        .filter((s: any) => s.serviceAreas && Array.isArray(s.serviceAreas))
        .flatMap((s: any) => s.serviceAreas)
        .map((a: any) => typeof a === 'string' ? a : a.city)
        .filter(Boolean);
      return [...new Set(serviceAreas)];
    }
    return [];
  }, [site?.serviceAreas, services]);

  useEffect(() => {
    console.log('ServingAreas - areas count:', areas.length, 'enabled:', enabled);
    if (!enabled || areas.length === 0 || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.area-item', {
        x: -20,
        stagger: 0.05,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.areas-list',
          start: 'top 80%',
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [enabled, areas.length]);

  if (!enabled) return null;

  const resolvedTitle = title || 'Service Areas';
  const resolvedDescription = description || 'Proudly serving communities across the region with professional roofing solutions.';

  return (
    <section
      ref={sectionRef}
      className={cn('relative w-full py-32 md:py-48 overflow-hidden', className)}
      style={{ backgroundColor: themeColors.pageBackground }}
    >
      {/* Dynamic Ghost Text Backdrop */}
      <div 
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden"
      >
        <span 
          className="text-[25vw] font-black leading-none opacity-[0.03] transition-all duration-700 ease-out whitespace-nowrap"
          style={{ 
            color: themeColors.mainText, 
            fontFamily: themeFonts.heading,
            transform: hoveredArea ? 'scale(1.1) translateY(0)' : 'scale(1) translateY(20px)',
            filter: hoveredArea ? 'blur(0px)' : 'blur(20px)'
          }}
        >
          {hoveredArea}
        </span>
      </div>

      <div className="relative max-w-[1600px] mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row gap-20 lg:gap-32">
          
          {/* Left Column: Fixed-style Branding */}
          <div className="lg:w-1/3 lg:sticky lg:top-32 h-fit">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-[1px]" style={{ backgroundColor: themeColors.primaryButton }} />
              <span className="text-[10px] tracking-[0.4em] uppercase opacity-50" style={{ color: themeColors.mainText }}>
                Areas
              </span>
            </div>
            <h2 
              className="text-5xl md:text-7xl font-bold tracking-tighter leading-[0.9] mb-10" 
              style={{ fontFamily: themeFonts.heading, color: themeColors.mainText }}
            >
              {resolvedTitle}
            </h2>
            <p 
              className="max-w-xs text-lg font-light leading-relaxed opacity-60" 
              style={{ color: themeColors.mainText }}
            >
              {resolvedDescription}
            </p>
          </div>

          {/* Right Column: High-End Interactive List */}
          <div className="lg:w-2/3 areas-list">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12">
              {areas.map((area, idx) => {
                const areaName = typeof area === 'string' ? area : area;
                const areaSlug = areaName.toLowerCase().replace(/[,\s]+/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '');
                const linkPath = serviceSlug ? `/service/${serviceSlug}/service-area/${areaSlug}` : `/service-area/${areaSlug}`;

                return (
                  <Link
                    key={`${areaName}-${idx}`}
                    href={linkPath}
                    onMouseEnter={() => setHoveredArea(areaName)}
                    onMouseLeave={() => setHoveredArea(null)}
                    className="area-item group block py-6 border-b border-current transition-all duration-300"
                    style={{ borderColor: `${themeColors.mainText}10` }}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-baseline gap-6">
                        <span 
                          className="text-[10px] opacity-30"
                          style={{ fontFamily: themeFonts.body }}
                        >
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <h3 
                          className="text-2xl md:text-3xl font-medium tracking-tight group-hover:translate-x-3 transition-transform duration-500"
                          style={{ color: themeColors.mainText, fontFamily: themeFonts.heading }}
                        >
                          {areaName}
                        </h3>
                      </div>

                      {/* Animated Arrow SVG */}
                      <svg 
                        width="24" 
                        height="24" 
                        viewBox="0 0 24 24" 
                        fill="none" 
                        className="opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500"
                        style={{ color: themeColors.primaryButton }}
                      >
                        <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                  </Link>
                );
              })}
            </div>

            {areas.length === 0 && (
              <div 
                className="py-20 opacity-30"
                style={{ fontFamily: themeFonts.body }}
              >
                —
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServingAreasSection;