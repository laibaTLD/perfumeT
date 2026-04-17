'use client';

import React, { useEffect, useRef, useState, useMemo, useCallback } from 'react';
import { Page } from '@/app/lib/types';
import { TiptapRenderer } from '@/app/components/ui/TiptapRenderer';
import { cn } from '@/app/lib/utils';
import { useThemeColors, useThemeFonts } from '@/app/hooks/useTheme';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface TestimonialsSectionProps {
  testimonialsSection: Page['testimonialsSection'];
  className?: string;
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({ testimonialsSection, className }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const themeColors = useThemeColors();
  const themeFonts = useThemeFonts();

  const items = useMemo(() => testimonialsSection?.testimonials || [], [testimonialsSection]);

  const scrollToIndex = useCallback((idx: number) => {
    const track = trackRef.current;
    if (!track) return;
    const target = track.querySelector<HTMLElement>(`[data-testimonial-index="${idx}"]`);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  }, []);

  const scrollByCard = (direction: -1 | 1) => {
    const next = Math.max(0, Math.min(items.length - 1, activeIndex + direction));
    scrollToIndex(next);
  };

  useEffect(() => {
    if (!testimonialsSection?.enabled || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.testimonial-header-content', {
        y: 40,
        opacity: 0,
        duration: 1.2,
        ease: 'power4.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [testimonialsSection]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || items.length === 0) return;

    const handler = () => {
      const children = Array.from(track.querySelectorAll<HTMLElement>('[data-testimonial-index]'));
      const trackRect = track.getBoundingClientRect();
      const trackCenterX = trackRect.left + trackRect.width / 2;

      let bestIdx = 0;
      let bestDist = Number.POSITIVE_INFINITY;
      children.forEach((el) => {
        const rect = el.getBoundingClientRect();
        const elCenterX = rect.left + rect.width / 2;
        const dist = Math.abs(elCenterX - trackCenterX);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = Number(el.dataset.testimonialIndex || 0);
        }
      });
      setActiveIndex(bestIdx);
    };

    track.addEventListener('scroll', handler, { passive: true });
    return () => track.removeEventListener('scroll', handler as any);
  }, [items.length]);

  if (!testimonialsSection?.enabled || items.length === 0) return null;

  return (
    <section
      ref={sectionRef}
      className={cn('relative w-full py-32 md:py-48 overflow-hidden', className)}
      style={{ backgroundColor: themeColors.pageBackground }}
    >
      {/* Editorial Quote Background */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[40vw] font-serif leading-none opacity-[0.03] select-none pointer-events-none"
        style={{ color: themeColors.mainText }}
      >
        &ldquo;
      </div>

      <div className="relative max-w-[1600px] mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="testimonial-header-content mb-24 md:mb-32 text-center">
          <span className="text-[10px] tracking-[0.5em] uppercase opacity-40 mb-6 block" style={{ color: themeColors.mainText }}>
            Client Stories
          </span>
          <h2 className="text-5xl md:text-7xl font-bold tracking-tighter leading-tight" style={{ fontFamily: themeFonts.heading, color: themeColors.mainText }}>
            <TiptapRenderer content={testimonialsSection.title} as="inline" />
          </h2>
        </div>

        {/* Focused Slider */}
        <div className="relative">
          <div
            ref={trackRef}
            className="flex gap-12 md:gap-24 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-12 items-center"
            style={{ scrollbarWidth: 'none' }}
          >
            {/* Invisible Spacer for Centering */}
            <div className="min-w-[10vw] md:min-w-[25vw] shrink-0" />
            
            {items.map((t, idx) => (
              <div
                key={`${t.name}-${idx}`}
                data-testimonial-index={idx}
                className={cn(
                  "testimonial-card min-w-[85%] md:min-w-[50%] lg:min-w-[40%] snap-center transition-all duration-700 ease-out",
                  activeIndex === idx ? "opacity-100 scale-110" : "opacity-20 scale-90 blur-[2px]"
                )}
              >
                <div className="flex flex-col items-center text-center">
                  <div 
                    className="text-2xl md:text-3xl lg:text-4xl font-light leading-relaxed mb-12 italic tracking-tight"
                    style={{ color: themeColors.mainText, fontFamily: themeFonts.heading }}
                  >
                    <TiptapRenderer content={t.text} />
                  </div>

                  <div className="flex flex-col items-center gap-2">
                    <div className="w-12 h-[1px] mb-4" style={{ backgroundColor: `${themeColors.mainText}20` }} />
                    <span className="text-sm font-bold uppercase tracking-widest" style={{ color: themeColors.mainText }}>
                      {t.name}
                    </span>
                    <span className="text-[11px] uppercase tracking-wider opacity-50" style={{ color: themeColors.mainText }}>
                      {t.role}{t.company && ` / ${t.company}`}
                    </span>
                  </div>
                </div>
              </div>
            ))}
            
            {/* Invisible Spacer for Centering */}
            <div className="min-w-[10vw] md:min-w-[25vw] shrink-0" />
          </div>

          {/* Minimalist Controls */}
          <div className="mt-20 flex flex-col items-center gap-12">
            {/* Large Progress Indicator */}
            <div className="relative w-64 h-[2px]" style={{ backgroundColor: `${themeColors.mainText}10` }}>
              <div 
                className="absolute top-0 left-0 h-full transition-all duration-700 ease-in-out"
                style={{ 
                  backgroundColor: themeColors.primaryButton,
                  width: `${((activeIndex + 1) / items.length) * 100}%` 
                }}
              />
            </div>

            {/* Custom SVG Navigation */}
            <div className="flex items-center gap-16">
              <button
                onClick={() => scrollByCard(-1)}
                disabled={activeIndex === 0}
                className="group flex items-center gap-4 disabled:opacity-20 transition-opacity"
                style={{ color: themeColors.mainText }}
              >
                <svg width="40" height="20" viewBox="0 0 40 20" fill="none" className="transition-transform group-hover:-translate-x-2">
                  <path d="M10 1L1 10L10 19" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M1 10H40" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
                <span className="text-[10px] uppercase tracking-[0.3em] font-medium hidden md:block">Prev</span>
              </button>

              <button
                onClick={() => scrollByCard(1)}
                disabled={activeIndex === items.length - 1}
                className="group flex items-center gap-4 disabled:opacity-20 transition-opacity"
                style={{ color: themeColors.mainText }}
              >
                <span className="text-[10px] uppercase tracking-[0.3em] font-medium hidden md:block">Next</span>
                <svg width="40" height="20" viewBox="0 0 40 20" fill="none" className="transition-transform group-hover:translate-x-2">
                  <path d="M30 1L39 10L30 19" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M39 10H0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;