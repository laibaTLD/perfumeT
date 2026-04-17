'use client';

import React, { useEffect, useRef, useMemo, useState } from 'react';
import { Page } from '@/app/lib/types';
import { TiptapRenderer } from '@/app/components/ui/TiptapRenderer';
import { getImageSrc, cn } from '@/app/lib/utils';
import { useThemeColors, useThemeFonts } from '@/app/hooks/useTheme';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface GallerySectionProps {
  gallerySection: Page['gallerySection'];
  className?: string;
}

export const GallerySection: React.FC<GallerySectionProps> = ({ gallerySection, className }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const themeColors = useThemeColors();
  const themeFonts = useThemeFonts();
  const [activeIdx, setActiveIdx] = useState(0);

  const images = useMemo(() => {
    return (gallerySection?.images || []).map((image: any, index: number) => {
      const imageUrl = typeof image === 'string' ? image : image?.url;
      const altText = typeof image === 'object' ? image?.altText : '';
      const caption = typeof image === 'object' ? image?.caption : '';
      return { id: `img-${index}`, imageUrl, altText, caption };
    }).filter(img => img.imageUrl);
  }, [gallerySection?.images]);

  useEffect(() => {
    if (!gallerySection?.enabled || !sectionRef.current || images.length === 0) return;

    const ctx = gsap.context(() => {
      const totalWidth = scrollRef.current?.scrollWidth || 0;
      const windowWidth = window.innerWidth;

      // Horizontal Pin Animation
      gsap.to(scrollRef.current, {
        x: -(totalWidth - windowWidth),
        ease: "power1.inOut",
        scrollTrigger: {
          trigger: triggerRef.current,
          pin: true,
          start: "top top",
          end: () => `+=${totalWidth * 0.8}`,
          scrub: 1,
          anticipatePin: 1,
          onUpdate: (self) => {
            const progress = Math.floor(self.progress * (images.length - 1));
            setActiveIdx(progress);
          }
        }
      });

      // Image Skew & Scale during scroll
      gsap.to(".gallery-card-inner", {
        skewX: 1,
        scale: 0.98,
        ease: "power2.inOut",
        scrollTrigger: {
          trigger: triggerRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.5
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [gallerySection, images.length]);

  if (!gallerySection?.enabled || images.length === 0) return null;

  return (
    <section ref={sectionRef} className={cn('relative w-full', className)}>
      <div ref={triggerRef} className="h-screen overflow-hidden" style={{ backgroundColor: themeColors.pageBackground }}>
        
        {/* Background Meta Data */}
        <div className="absolute top-12 left-12 z-20">
          <p 
            className="text-[10px] tracking-[0.5em] uppercase mb-2"
            style={{ color: `${themeColors.mainText}50` }}
          >
            Gallery
          </p>
          <div className="flex items-baseline gap-2">
            <span 
              className="text-4xl font-light" 
              style={{ fontFamily: themeFonts.heading, color: themeColors.mainText }}
            >
              {String(activeIdx + 1).padStart(2, '0')}
            </span>
            <span 
              className="text-sm"
              style={{ color: `${themeColors.mainText}20` }}
            >
              / {String(images.length).padStart(2, '0')}
            </span>
          </div>
        </div>

        {/* Title Overlay (Pinned) */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
          <h2 
            className="text-[15vw] font-black uppercase tracking-tighter opacity-[0.03] leading-none"
            style={{ color: themeColors.mainText, fontFamily: themeFonts.heading }}
          >
            <TiptapRenderer content={gallerySection.title} as="inline" />
          </h2>
        </div>

        {/* Horizontal Scroll Track */}
        <div ref={scrollRef} className="flex items-center h-full px-[10vw] gap-[5vw] will-change-transform">
          {images.map((img, idx) => (
            <div key={img.id} className="relative flex-shrink-0 w-[70vw] md:w-[45vw] lg:w-[35vw]">
              <div className="gallery-card-inner group relative aspect-[4/5] overflow-hidden rounded-sm transition-transform duration-500">
                
                {/* Image Wrap */}
                <div className="absolute inset-0 grayscale hover:grayscale-0 transition-all duration-700 ease-in-out">
                  <img
                    src={getImageSrc(img.imageUrl)}
                    alt={img.altText || ''}
                    className="w-full h-full object-cover scale-110 group-hover:scale-100 transition-transform duration-1000"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Dynamic Description (Bottom Left) */}
        <div className="absolute bottom-12 left-12 max-w-xs z-20">
          <div className="text-xs leading-relaxed opacity-40" style={{ color: themeColors.mainText }}>
            <TiptapRenderer content={gallerySection.description} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default GallerySection;