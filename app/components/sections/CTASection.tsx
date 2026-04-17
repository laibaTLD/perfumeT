'use client';

import React, { useEffect, useRef, useMemo } from 'react';
import Link from 'next/link';
import { Page } from '@/app/lib/types';
import { TiptapRenderer } from '@/app/components/ui/TiptapRenderer';
import { getImageSrc, cn } from '@/app/lib/utils';
import { useThemeColors, useThemeFonts } from '@/app/hooks/useTheme';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export const CTASection: React.FC<{ ctaSection: Page['ctaSection'] }> = ({ ctaSection }) => {
  const themeColors = useThemeColors();
  const themeFonts = useThemeFonts();
  const containerRef = useRef<HTMLElement>(null);
  const bgImageRef = useRef<HTMLDivElement>(null);
  const slidingTextRef = useRef<HTMLDivElement>(null);

  const backgroundImageUrl = useMemo(() => 
    ctaSection?.backgroundImage ? getImageSrc(ctaSection.backgroundImage) : null
  , [ctaSection?.backgroundImage]);

  useEffect(() => {
    if (!ctaSection?.enabled || !containerRef.current) return;

    const ctx = gsap.context(() => {
      // 1. Horizontal Text Glide (Moves opposite to scroll)
      gsap.to(slidingTextRef.current, {
        xPercent: -20,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        }
      });

      // 2. Vertical Image Parallax + Scale
      gsap.fromTo(bgImageRef.current, 
        { yPercent: -15, scale: 1.2 },
        { 
          yPercent: 15, 
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          }
        }
      );

      // 3. Floating Content Reveal (Gentle tilt/stagger)
      gsap.from('.cta-float-item', {
        y: 100,
        opacity: 0,
        duration: 1.5,
        ease: 'power4.out',
        stagger: 0.2,
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 60%',
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, [ctaSection]);

  if (!ctaSection?.enabled) return null;

  return (
    <section
      ref={containerRef}
      className="relative w-full py-48 md:py-64 overflow-hidden flex items-center justify-center"
      style={{ backgroundColor: themeColors.pageBackground }}
    >
      {/* LAYER 1: THE SLIDING WATERMARK */}
      <div 
        ref={slidingTextRef}
        className="absolute top-1/2 left-0 -translate-y-1/2 whitespace-nowrap pointer-events-none select-none z-0 opacity-[0.05]"
        style={{ 
          fontFamily: themeFonts.heading, 
          color: themeColors.mainText,
          fontSize: '25vw'
        }}
      >
        <TiptapRenderer content={ctaSection.title} as="inline" />
      </div>

      <div className="relative max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* LAYER 2: THE PARALLAX IMAGE CONTAINER */}
        <div className="lg:col-span-6 relative aspect-[4/5] md:aspect-square lg:aspect-[3/4] overflow-hidden rounded-sm shadow-2xl z-10">
          <div ref={bgImageRef} className="absolute inset-0 w-full h-full">
            {backgroundImageUrl && (
              <img
                src={backgroundImageUrl}
                className="w-full h-full object-cover"
                alt="CTA Background"
              />
            )}
            {/* Subtle Gradient for depth */}
            <div 
              className="absolute inset-0"
              style={{ background: `linear-gradient(to top, ${themeColors.pageBackground}30, transparent)` }}
            />
          </div>
        </div>

        {/* LAYER 3: FLOATING CONTENT */}
        <div className="lg:col-span-6 lg:pl-12 flex flex-col items-start z-20">
          <div className="cta-float-item mb-6">
            <span 
              className="text-[10px] uppercase tracking-[0.4em] opacity-50"
              style={{ color: themeColors.mainText }}
            >
              Get Started
            </span>
          </div>

          <h2
            className="cta-float-item text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-[0.9] mb-10"
            style={{ fontFamily: themeFonts.heading, color: themeColors.mainText }}
          >
            <TiptapRenderer content={ctaSection.title} as="inline" />
          </h2>

          <div 
            className="cta-float-item text-lg md:text-xl font-light max-w-md leading-relaxed mb-12 opacity-70"
            style={{ color: themeColors.mainText }}
          >
            <TiptapRenderer content={ctaSection.description} />
          </div>

          <div className="cta-float-item">
            {ctaSection.primaryButton && (
              <Link
                href={ctaSection.primaryButton.href || '/'}
                className="group relative flex items-center gap-6 px-10 py-6 rounded-full overflow-hidden transition-all bg-white text-gray-900"
              >
                <span className="text-xs font-bold uppercase tracking-[0.2em] relative z-10">
                  {ctaSection.primaryButton.label}
                </span>
                <div 
                  className="relative z-10 w-8 h-8 rounded-full flex items-center justify-center transition-colors bg-gray-900/20"
                >
                  <div className="group-hover:opacity-100 transition-opacity bg-gray-900/40" />
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M7 17L17 7M17 7H7M17 7V17" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                
                {/* Magnetic-style hover effect background */}
                <div 
                  className="absolute inset-0 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.7,0,0.3,1)] bg-gray-900/10"
                />
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;