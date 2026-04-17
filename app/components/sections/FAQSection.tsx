'use client';

import React, { useState, useMemo, memo, useCallback, useRef, useEffect } from 'react';
import { Page } from '@/app/lib/types';
import { TiptapRenderer } from '@/app/components/ui/TiptapRenderer';
import { cn } from '@/app/lib/utils';
import { useThemeColors, useThemeFonts } from '@/app/hooks/useTheme';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface FAQSectionProps {
  faqSection: Page['faqSection'];
  className?: string;
}

export const FAQSection: React.FC<FAQSectionProps> = memo(({ faqSection, className }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const themeColors = useThemeColors();
  const themeFonts = useThemeFonts();
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!faqSection?.enabled || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.faq-row', {
        y: 40,
        stagger: 0.1,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.faq-list',
          start: 'top 85%',
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [faqSection]);

  const toggle = useCallback((index: number) => {
    setOpenIndex(prev => prev === index ? null : index);
  }, []);

  // Helper to safely render Tiptap or String
  const renderContent = (content: any, isInline: boolean = false) => {
    if (!content) return null;
    // If it's already a string, just return it
    if (typeof content === 'string') return content;
    // Otherwise, use the renderer
    return <TiptapRenderer content={content} as={isInline ? "inline" : "div"} />;
  };

  if (!faqSection?.enabled || !faqSection.items || faqSection.items.length === 0) {
    console.log('FAQ Section not rendering:', { enabled: faqSection?.enabled, itemsLength: faqSection?.items?.length });
    return null;
  }

  console.log('FAQ Section items:', faqSection.items);

  return (
    <section
      ref={sectionRef}
      className={cn('relative w-full py-32 md:py-48 overflow-hidden', className)}
      style={{ backgroundColor: themeColors.pageBackground }}
    >
      <div 
        className="absolute top-0 right-0 text-[30vw] font-black opacity-[0.02] pointer-events-none select-none translate-x-1/4 -translate-y-1/4"
        style={{ color: themeColors.mainText, fontFamily: themeFonts.heading }}
      >
        FAQ
      </div>

      <div className="relative max-w-[1600px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-20">
          
          <div className="lg:col-span-1">
            <div className="lg:sticky lg:top-32">
              <span className="text-[10px] tracking-[0.5em] uppercase opacity-40 mb-6 block" style={{ color: themeColors.mainText }}>
                FAQ
              </span>
              <h2 
                className="text-5xl md:text-7xl font-bold tracking-tighter leading-[0.9] mb-8" 
                style={{ fontFamily: themeFonts.heading, color: themeColors.mainText }}
              >
                {renderContent(faqSection.title, true)}
              </h2>
              <div className="max-w-xs opacity-60 text-base leading-relaxed" style={{ color: themeColors.mainText }}>
                {renderContent(faqSection.description)}
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 faq-list">
            {faqSection.items.map((item, index) => {
              const isOpen = openIndex === index;
              return (
                <div
                  key={index}
                  className="faq-row border-b border-current transition-all duration-500 group"
                  style={{ color: themeColors.mainText, borderColor: `${themeColors.mainText}15` }}
                >
                  <button
                    type="button"
                    onClick={() => toggle(index)}
                    className="w-full flex items-start justify-between py-10 text-left"
                  >
                    <div className="flex items-start gap-8 md:gap-16">
                      <span 
                        className="text-xs opacity-30 mt-2"
                        style={{ fontFamily: themeFonts.body }}
                      >
                        {String(index + 1).padStart(2, '0')}
                      </span>

                      <h3
                        className={cn(
                          "text-2xl md:text-3xl lg:text-4xl font-medium tracking-tight transition-all duration-500",
                          isOpen ? "opacity-100" : "opacity-60 group-hover:opacity-100"
                        )}
                        style={{ fontFamily: themeFonts.heading }}
                      >
                        {renderContent(item.question, true)}
                      </h3>
                    </div>

                    <div className="relative w-8 h-8 mt-2 shrink-0">
                      <span 
                        className={cn(
                          "absolute top-1/2 left-0 w-full h-[1px] transition-transform duration-500",
                          isOpen ? "rotate-180" : ""
                        )} 
                        style={{ backgroundColor: isOpen ? themeColors.primaryButton : 'currentColor' }}
                      />
                      <span 
                        className={cn(
                          "absolute top-0 left-1/2 h-full w-[1px] bg-current transition-transform duration-500",
                          isOpen ? "rotate-90 scale-0" : ""
                        )} 
                      />
                    </div>
                  </button>

                  <div
                    className={cn(
                      "grid transition-all duration-500 ease-in-out",
                      isOpen ? "grid-rows-[1fr] pb-12 opacity-100" : "grid-rows-[0fr] opacity-0"
                    )}
                  >
                    <div className="overflow-hidden">
                      <div className="flex gap-8 md:gap-16">
                        <div className="w-6 md:w-10 font-mono opacity-0 shrink-0 select-none">00</div>
                        <div 
                          className="text-lg md:text-xl font-light leading-relaxed max-w-2xl opacity-70"
                          style={{ color: themeColors.mainText }}
                        >
                          {renderContent(item.answer)}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
});

FAQSection.displayName = 'FAQSection';

export default FAQSection;