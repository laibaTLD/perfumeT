'use client';

import React, { useEffect, useRef } from 'react';
import { Page } from '@/app/lib/types';
import { TiptapRenderer } from '@/app/components/ui/TiptapRenderer';
import { useThemeColors, useThemeFonts } from '@/app/hooks/useTheme';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export const WhyChooseUsSection: React.FC<{ whyChooseUsSection: Page['whyChooseUsSection'] }> = ({ whyChooseUsSection }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const themeColors = useThemeColors();
  const themeFonts = useThemeFonts();

  useEffect(() => {
    if (!whyChooseUsSection?.enabled || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.why-card');
      
      // The "Unfolding Monolith" effect
      cards.forEach((card: any, i: number) => {
        if (i === 0) return; // First card stays put

        gsap.fromTo(card, 
          { 
            yPercent: 100,
            rotateX: -15,
            scale: 0.9,
            transformOrigin: "top center"
          },
          {
            yPercent: 0,
            rotateX: 0,
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: card,
              start: "top bottom",
              end: "top top",
              scrub: true,
            }
          }
        );
      });

      // Kinetic Background Text that reacts to scroll speed
      gsap.to(".kinetic-bg", {
        xPercent: -30,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 2,
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [whyChooseUsSection]);

  if (!whyChooseUsSection?.enabled) return null;

  const items = whyChooseUsSection.items || [];

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-visible"
      style={{ backgroundColor: themeColors.pageBackground }}
    >
      {/* DYNAMIC KINETIC WATERMARK */}
<div className="sticky top-0 h-screen w-full flex items-center overflow-hidden pointer-events-none z-0">
  <span 
    className="kinetic-bg whitespace-nowrap text-[35vw] font-black uppercase italic leading-none select-none opacity-20" 
    style={{ 
      fontFamily: themeFonts.heading,
      color: 'transparent',
      // This creates a visible outline that works on any background
      WebkitTextStroke: `2px ${themeColors.mainText}`,
    }}
  >
    <TiptapRenderer content={whyChooseUsSection.title} as="inline" /> • 
    <TiptapRenderer content={whyChooseUsSection.title} as="inline" /> •
  </span>
</div>

      <div className="relative z-10">
        {items.map((item, index) => (
          <div 
            key={index} 
            className="why-card sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden border-t"
            style={{ backgroundColor: themeColors.pageBackground }}
          >
            <div className="max-w-7xl w-full px-6 md:px-24 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-end">
              
              {/* LEFT: THE ANCHOR */}
              <div className="lg:col-span-8">
                <div className="flex items-center gap-6 mb-12 opacity-40 text-[10px] tracking-[0.6em] uppercase">
                    <span style={{ color: themeColors.primaryButton }}>0{index + 1}</span>
                    <div className="h-[1px] w-24 bg-current" />
                    <span style={{ color: themeColors.mainText }}>Value</span>
                </div>
                
                <h3 
                  className="text-6xl md:text-8xl lg:text-9xl font-light tracking-tighter leading-[0.8] mb-8"
                  style={{ fontFamily: themeFonts.heading, color: themeColors.mainText }}
                >
                  <TiptapRenderer content={item.title} as="inline" />
                </h3>
              </div>

              {/* RIGHT: THE SUBTEXT */}
              <div className="lg:col-span-4 pb-4">
                <div 
                  className="text-lg md:text-xl font-light leading-relaxed opacity-60 max-w-sm border-l-2 pl-8"
                  style={{ borderColor: themeColors.primaryButton, color: themeColors.mainText }}
                >
                  <TiptapRenderer content={item.description} />
                </div>
                
              </div>

            </div>

            {/* DECORATIVE CORNER BRACKETS */}
            <div 
              className="absolute top-12 left-12 w-12 h-12 border-t border-l"
              style={{ borderColor: `${themeColors.mainText}10` }}
            />
            <div 
              className="absolute bottom-12 right-12 w-12 h-12 border-b border-r"
              style={{ borderColor: `${themeColors.mainText}10` }}
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default WhyChooseUsSection;