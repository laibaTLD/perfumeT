'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Page } from '@/app/lib/types';
import { getImageSrc, cn } from '@/app/lib/utils';
import { TiptapRenderer } from '@/app/components/ui/TiptapRenderer';
import { useThemeColors, useThemeFonts } from '@/app/hooks/useTheme';

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface HeroSectionProps {
  hero: Page['hero'];
  className?: string;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ hero, className }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const themeColors = useThemeColors();
  const themeFonts = useThemeFonts();

  useEffect(() => {
    if (!hero?.enabled) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      // 1. Soft Scaling & Fade for Image Background (Premium Presentation)
      tl.fromTo(containerRef.current,
        { opacity: 0, scale: 1.25 },
        { opacity: 1, scale: 1, duration: 2.5, ease: "expo.out" }
      );

      // 2. Title Fade In
      tl.fromTo('.hero-title',
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1.2, ease: "power3.out" },
        "-=1.5"
      );

      // 3. Subtext Gentle Upward Float
      tl.fromTo('.hero-description',
        { opacity: 0, y: 25 },
        { opacity: 1, y: 0, duration: 1.8, ease: "power2.out" },
        "-=1.0"
      );

      // 4. CTA Button - Slides Up and Fades In
      tl.fromTo('.hero-cta',
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1.2, ease: "power2.out" },
        "-=0.8"
      );

      // 5. Subtle Parallax with Scroll (Immersive Depth)
      gsap.to(imageRef.current, {
        yPercent: 20,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true
        }
      });

      gsap.to(".hero-content-inner", {
        yPercent: -15,
        opacity: 0.5,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true
        }
      });

      // Simple Reveal for the Scroll Hint
      tl.fromTo('.hero-scroll-hint', 
        { opacity: 0, y: -20 }, 
        { opacity: 0.6, y: 0, duration: 1 }, 
        "-=0.5"
      );

    }, sectionRef);

    return () => ctx.revert();
  }, [hero]);

  // Get title from hero data - handle both string and Tiptap content
  const titleContent = hero?.title;

  // Get background image
  const mainImage = hero?.mediaItems?.[0] || hero?.media;

  if (!hero?.enabled) return null;

  return (
    <section
      ref={sectionRef}
      className={cn(
        'relative w-full h-screen min-h-[750px] overflow-hidden flex items-center justify-center text-center',
        className
      )}
      style={{ backgroundColor: themeColors.pageBackground }}
    >
      {/* Background Image Layer */}
      <div
        ref={containerRef}
        className="absolute inset-0 w-full h-full z-0 overflow-hidden"
      >
        {mainImage ? (
          <img
            ref={imageRef}
            src={getImageSrc(mainImage.url)}
            alt={mainImage.altText || ''}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="w-full h-[120%] object-cover absolute top-[-10%] left-0"
          />
        ) : (
          <div 
            className="w-full h-[120%] absolute top-[-10%] left-0"
            style={{ backgroundColor: themeColors.primaryButton }}
          />
        )}
        {/* Cinematic Overlays */}
        <div className="absolute inset-0" style={{ backgroundColor: `${themeColors.darkPrimaryText}30` }} />
        <div className="absolute inset-0" style={{ background: `linear-gradient(to bottom, ${themeColors.darkPrimaryText}20, transparent, ${themeColors.darkPrimaryText}40)` }} />
      </div>

      {/* Content Layer */}
      <div className="hero-content-inner relative z-10 w-full max-w-5xl px-6">
        {/* Title with fade animation */}
        <h1 
          ref={titleRef}
          className="hero-title text-5xl md:text-7xl lg:text-8xl tracking-tight leading-[1.1] mb-10 drop-shadow-2xl"
          style={{ fontFamily: themeFonts.heading, color: themeColors.lightPrimaryText }}
        >
          <TiptapRenderer content={titleContent} as="inline" />
        </h1>

        {/* Gentle Float Subtext */}
        <div className="hero-description max-w-xl mx-auto mb-12">
          <div 
            className="text-sm md:text-base lg:text-lg font-light leading-relaxed tracking-[0.15em] drop-shadow-md"
            style={{ color: themeColors.lightSecondaryText }}
          >
            {hero?.description ? (
              <TiptapRenderer content={hero.description} as="inline" />
            ) : (
              "Professional services tailored to your needs"
            )}
          </div>
        </div>

        {/* CTA Button - Slides Up and Fades In */}
        {hero?.primaryCta && (
          <div className="hero-cta">
            <a 
              href={hero.primaryCta.href || '#'}
              className="group relative inline-flex items-center gap-3 px-10 py-4 backdrop-blur-sm border text-white text-xs uppercase tracking-[0.3em] font-light overflow-hidden transition-all duration-500 hover:tracking-[0.35em]"
              style={{ 
                fontFamily: themeFonts.body,
                backgroundColor: `${themeColors.primaryButton}40`,
                borderColor: `${themeColors.primaryButton}80`
              }}
            >
              <span className="relative z-10">
                {hero.primaryCta.label}
              </span>
              <div 
                className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700"
                style={{ backgroundColor: `${themeColors.primaryButton}30` }}
              />
            </a>
          </div>
        )}
      </div>

      {/* Modern, Minimal Scroll Indicator */}
      <div className="hero-scroll-hint absolute bottom-12 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-4">
        <span className="text-[10px] uppercase tracking-[0.5em] font-light" style={{ color: `${themeColors.lightPrimaryText}50` }}>—</span>
        <div className="w-[1px] h-16 relative overflow-hidden" style={{ background: `linear-gradient(to bottom, ${themeColors.lightPrimaryText}60, transparent)` }}>
          <div className="absolute top-0 left-0 w-full h-full -translate-y-full animate-scroll-flow" style={{ backgroundColor: `${themeColors.lightPrimaryText}80` }} />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
