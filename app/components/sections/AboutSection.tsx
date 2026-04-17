'use client';

import React, { useEffect, useRef } from 'react';
import { Page } from '@/app/lib/types';
import { TiptapRenderer } from '@/app/components/ui/TiptapRenderer';
import { getImageSrc, cn } from '@/app/lib/utils';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { useThemeColors, useThemeFonts } from '@/app/hooks/useTheme';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface AboutSectionProps {
  aboutSection: Page['aboutSection'];
  className?: string;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ aboutSection, className }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const themeColors = useThemeColors();
  const themeFonts = useThemeFonts();

  useEffect(() => {
    if (!aboutSection?.enabled) return;

    const ctx = gsap.context(() => {
      // Elegant Reveal for the Image
      gsap.fromTo('.about-visual',
        { clipPath: 'inset(0 100% 0 0)', opacity: 0 },
        {
          clipPath: 'inset(0 0% 0 0)',
          opacity: 1,
          duration: 1.8,
          ease: 'power4.inOut',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' }
        }
      );

      // Staggered Content reveal
      const tl = gsap.timeline({
        scrollTrigger: { trigger: '.about-content', start: 'top 85%' }
      });

      tl.fromTo('.about-title', { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1.2 })
        .fromTo('.about-desc', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 1 }, "-=0.8")
        .fromTo('.about-feature-item', { x: -20, opacity: 0 }, { x: 0, opacity: 1, stagger: 0.2 }, "-=0.5")
        .fromTo('.about-cta', { opacity: 0 }, { opacity: 1 }, "-=0.5");

    }, sectionRef);

    return () => ctx.revert();
  }, [aboutSection]);

  if (!aboutSection?.enabled) return null;

  const imageUrl = aboutSection.image
    ? getImageSrc(
      typeof aboutSection.image === 'object' && aboutSection.image !== null
        ? aboutSection.image.url
        : aboutSection.image
    )
    : null;

  return (
    <section
      ref={sectionRef}
      className={cn(
        'relative w-full py-32 md:py-48 lg:py-0 overflow-hidden',
        className
      )}
      style={{ backgroundColor: themeColors.sectionBackgroundDark }}
    >
      {/* Background Decorative Element */}
      <div
        className="absolute top-0 right-0 w-1/3 h-full pointer-events-none"
        style={{ background: `linear-gradient(to left, ${themeColors.lightPrimaryText}02, transparent)` }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center">

          {/* Left - Luxury Visual */}
          <div className="lg:col-span-6 about-visual">
            <div className="relative aspect-[4/5] overflow-hidden group">
              {imageUrl ? (
                <img
                  src={imageUrl}
                  alt={aboutSection.title || ''}
                  className="w-full h-full object-cover grayscale-[0.3] group-hover:grayscale-0 transition-all duration-1000 scale-110 group-hover:scale-100"
                />
              ) : (
                <div
                  className="w-full h-full"
                  style={{ backgroundColor: themeColors.cardBackgroundDark }}
                />
              )}
              {/* Subtle Inner Overlay */}
              <div 
                className="absolute inset-0"
                style={{ boxShadow: `inset 0 0 0 1px ${themeColors.lightPrimaryText}10` }}
              />
            </div>
          </div>

          {/* Right - Editorial Content */}
          <div className="lg:col-span-6 relative">
            <div className="about-content max-w-lg">
              {/* Decorative Line (Matches Hero) */}
              <div
                className="w-12 h-[1px] mb-12"
                style={{ backgroundColor: themeColors.primaryButton, opacity: 0.4 }}
              />

              {aboutSection.title && (
                <h2
                  className="about-title text-4xl md:text-5xl lg:text-6xl font-extralight tracking-tight leading-[1.1] mb-10"
                  style={{
                    color: themeColors.darkPrimaryText,
                    fontFamily: themeFonts.heading
                  }}
                >
                  <TiptapRenderer content={aboutSection.title} as="inline" />
                </h2>
              )}

              {aboutSection.description && (
                <div
                  className="about-desc text-base md:text-lg font-light leading-relaxed mb-12"
                  style={{
                    color: themeColors.darkPrimaryText,
                    fontFamily: themeFonts.body
                  }}
                >
                  <TiptapRenderer content={aboutSection.description} as="inline" />
                </div>
              )}

              {/* Minimalist Features */}
              {aboutSection.features && aboutSection.features.length > 0 && (
                <div className="space-y-6 mb-12">
                  {aboutSection.features.slice(0, 3).map((feature, index) => (
                    <div key={index} className="about-feature-item flex items-center gap-6 group">
                      <span
                        className="text-[10px] font-light uppercase tracking-[0.3em]"
                        style={{ color: themeColors.darkPrimaryText, opacity: 0.5 }}
                      >
                        0{index + 1}
                      </span>
                      <div
                        className="h-[1px] w-4 group-hover:w-8 transition-all duration-500"
                        style={{ backgroundColor: themeColors.primaryButton, opacity: 0.2 }}
                      />
                      <span
                        className="text-sm tracking-wide font-light"
                        style={{ color: themeColors.darkPrimaryText, opacity: 0.8 }}
                      >
                        {feature.label}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {/* Premium CTA */}
              <div className="about-cta">
                <a
                  href="/about-us"
                  className="inline-flex items-center gap-5 group py-2"
                >
                  <span
                    className="text-xs uppercase tracking-[0.4em] transition-colors"
                    style={{ color: themeColors.darkPrimaryText }}
                  >
                    Learn More
                  </span>
                  <div
                    className="relative w-10 h-10 rounded-full border flex items-center justify-center transition-all duration-500 overflow-hidden"
                    style={{ borderColor: `${themeColors.darkPrimaryText}33` }}
                  >
                    <ArrowRight
                      className="w-4 h-4 transition-transform group-hover:translate-x-1"
                      style={{ color: themeColors.darkPrimaryText }}
                    />
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;