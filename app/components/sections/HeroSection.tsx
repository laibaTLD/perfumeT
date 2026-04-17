'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Link from 'next/link';
import { Page } from '@/app/lib/types';
import { cn } from '@/app/lib/utils';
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
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const themeColors = useThemeColors();
  const themeFonts = useThemeFonts();

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      // 1. Soft Scaling & Fade for Video Background (Premium Presentation)
      tl.fromTo(containerRef.current,
        { opacity: 0, scale: 1.25 },
        { opacity: 1, scale: 1, duration: 2.5, ease: "expo.out" }
      );

      // 2. Letter-by-Letter Reveal (Artisanal Craftsmanship)
      tl.fromTo('.char',
        { opacity: 0, y: 15, scale: 1.2 },
        { 
          opacity: 1, 
          y: 0, 
          scale: 1, 
          stagger: 0.04, 
          duration: 1.2, 
          ease: "back.out(1.7)" 
        },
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
      gsap.to(videoRef.current, {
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

  // Helper to split text into characters for the letter-by-letter reveal
  const renderSplitText = (text: string) => {
    return text.split("").map((char, i) => (
      <span key={i} className="char inline-block whitespace-pre will-change-transform">
        {char}
      </span>
    ));
  };

  // Get title from hero data (Tiptap JSON)
  const titleText = hero?.title?.content?.[0]?.content?.[0]?.text || '';
  const titleParts = titleText.split(' ');
  const firstLine = titleParts.slice(0, Math.ceil(titleParts.length / 2)).join(' ');
  const secondLine = titleParts.slice(Math.ceil(titleParts.length / 2)).join(' ');

  return (
    <section
      ref={sectionRef}
      className={cn(
        'relative w-full h-screen min-h-[750px] overflow-hidden flex items-center justify-center text-center',
        className
      )}
      style={{ backgroundColor: themeColors.pageBackground }}
    >
      {/* Background Video Layer */}
      <div
        ref={containerRef}
        className="absolute inset-0 w-full h-full z-0 overflow-hidden"
      >
        <video
          ref={videoRef}
          src="/perfumew.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-[120%] object-cover absolute top-[-10%] left-0"
        />
        {/* Cinematic Overlays */}
        <div className="absolute inset-0" style={{ backgroundColor: `${themeColors.darkPrimaryText}30` }} />
        <div className="absolute inset-0" style={{ background: `linear-gradient(to bottom, ${themeColors.darkPrimaryText}20, transparent, ${themeColors.darkPrimaryText}40)` }} />
      </div>

      {/* Content Layer */}
      <div className="hero-content-inner relative z-10 w-full max-w-5xl px-6">
        {/* Letter-by-Letter Reveal Title */}
        <h1 
          ref={titleRef}
          className="text-6xl md:text-8xl lg:text-9xl tracking-tight leading-[1.1] mb-10 drop-shadow-2xl"
          style={{ fontFamily: themeFonts.heading, color: themeColors.lightPrimaryText }}
        >
          <div className="block overflow-hidden">
            {renderSplitText(firstLine)}
          </div>
          {secondLine && (
            <div className="block italic font-extralight opacity-90 overflow-hidden">
              {renderSplitText(secondLine)}
            </div>
          )}
        </h1>

        {/* Gentle Float Subtext */}
        <div className="hero-description max-w-xl mx-auto mb-12">
          <div 
            className="text-sm md:text-base lg:text-lg font-light leading-relaxed tracking-[0.15em] drop-shadow-md"
            style={{ color: themeColors.lightSecondaryText }}
          >
            {hero?.description && (
              <TiptapRenderer content={hero.description} as="inline" />
            )}
          </div>
        </div>

        {/* CTA Button - Slides Up and Fades In */}
        <div className="hero-cta">
          {hero?.primaryCta?.href && (
            <Link 
              href={hero.primaryCta.href}
              className="group relative px-10 py-4 backdrop-blur-sm border text-xs uppercase tracking-[0.3em] font-light overflow-hidden transition-all duration-500 hover:tracking-[0.35em] inline-block"
              style={{ backgroundColor: `${themeColors.lightPrimaryText}10`, borderColor: `${themeColors.lightPrimaryText}30`, color: themeColors.lightPrimaryText, fontFamily: themeFonts.body }}
            >
              <span className="relative z-10">
                {hero.primaryCta.label}
              </span>
              <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700" style={{ background: `linear-gradient(to right, transparent, ${themeColors.lightPrimaryText}10, transparent)` }} />
            </Link>
          )}
        </div>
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