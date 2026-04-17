'use client';

import React, { useMemo, memo, useRef, useEffect } from 'react';
import Link from 'next/link';
import { Page } from '@/app/lib/types';
import { TiptapRenderer } from '@/app/components/ui/TiptapRenderer';
import { cn, getImageSrc } from '@/app/lib/utils';
import { useThemeColors, useThemeFonts } from '@/app/hooks/useTheme';
import { useWebBuilder } from '@/app/providers/WebBuilderProvider';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface ProjectsSectionProps {
  projectsSection: Page['projectsSection'];
  className?: string;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = memo(({ projectsSection, className }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const themeColors = useThemeColors();
  const themeFonts = useThemeFonts();
  const { projects } = useWebBuilder();

  useEffect(() => {
    if (!projectsSection?.enabled || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray('.project-reel-item');
      
      items.forEach((item: any, i: number) => {
        gsap.fromTo(item, 
          { y: 100, opacity: 0 },
          { 
            y: 0, 
            opacity: 1, 
            duration: 1.2,
            ease: "power4.out",
            scrollTrigger: {
              trigger: item,
              start: "top 90%",
              toggleActions: "play none none reverse"
            }
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [projectsSection]);

  const displayItems = useMemo(() => {
    const publishedProjects = (projects || []).filter((p) => p.status === 'published');
    return projectsSection?.projects?.length ? projectsSection.projects : publishedProjects;
  }, [projects, projectsSection?.projects]);

  if (!projectsSection?.enabled || displayItems.length === 0) return null;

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
      <div className="relative max-w-[1600px] mx-auto px-6 md:px-12">
        
        {/* Minimalist Header */}
        <div className="mb-24 flex flex-col md:flex-row md:items-end justify-between gap-12">
          <div className="max-w-2xl">
            <span className="text-[10px] tracking-[0.5em] uppercase opacity-40 mb-6 block" style={{ color: themeColors.mainText }}>
                Portfolio
            </span>
            <h2 className="text-6xl md:text-8xl font-bold tracking-tightest leading-[0.85]" style={{ fontFamily: themeFonts.heading, color: themeColors.mainText }}>
              <TiptapRenderer content={projectsSection.title} as="inline" />
            </h2>
          </div>
          <div className="max-w-xs opacity-60 text-sm md:text-base leading-relaxed" style={{ color: themeColors.mainText }}>
             <TiptapRenderer content={projectsSection.description} />
          </div>
        </div>

        {/* Project Reel Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-y-24 lg:gap-x-12">
          {displayItems.map((item: any, idx) => {
            const imageUrl = getImageUrl(item.featuredImage || item.image);
            const titleText = item.name || item.title || '';
            const locationText = item.location || '';
            
            // This creates the alternating "High-Low" architectural layout
            const isLarge = idx % 3 === 0;
            const colSpan = isLarge ? "lg:col-span-7" : "lg:col-span-5";

            return (
              <div key={idx} className={cn("project-reel-item group", colSpan)}>
                <Link href={`/project-detail/${item.slug || ''}`} className="block relative">
                  
                  {/* Container with Over-Sized Border */}
                  <div 
                    className="relative aspect-[16/10] overflow-hidden group-hover:shadow-2xl transition-all duration-700"
                    style={{ backgroundColor: themeColors.sectionBackground }}
                  >
                    {imageUrl && (
                        <img
                          src={imageUrl}
                          alt={String(titleText)}
                          className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-1000 ease-out"
                        />
                    )}

                    {/* Dynamic Labeling Overlay */}
                    <div className="absolute top-0 left-0 w-full h-full p-8 flex flex-col justify-between pointer-events-none">
                        <div className="flex justify-between items-start">
                             <span 
                               className="text-[10px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                               style={{ fontFamily: themeFonts.body, color: themeColors.lightPrimaryText }}
                             >
                               {idx + 1 < 10 ? `0${idx + 1}` : idx + 1}
                             </span>
                             {/* Custom SVG Arrow (No Lucide) */}
                             <div 
                               className="w-12 h-12 flex items-center justify-center rounded-full translate-x-4 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-500"
                               style={{ border: `1px solid ${themeColors.lightPrimaryText}20` }}
                             >
                                <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path 
                                      d="M1.20308 1.03223L12.9177 1.03223L12.9177 12.7468M12.9177 1.03223L1.20308 12.7468" 
                                      stroke={themeColors.lightPrimaryText} 
                                      strokeWidth="2"
                                    />
                                </svg>
                             </div>
                        </div>
                    </div>
                  </div>

                  {/* Project Info - Below Image */}
                  <div 
                    className="mt-8 flex justify-between items-baseline border-b pb-6"
                    style={{ borderColor: `${themeColors.mainText}10` }}
                  >
                    <div>
                      <h3 className="text-2xl md:text-3xl font-bold tracking-tight mb-2" style={{ fontFamily: themeFonts.heading, color: themeColors.mainText }}>
                        {typeof titleText === 'string' ? titleText : <TiptapRenderer content={titleText} as="inline" />}
                      </h3>
                      <p className="text-[10px] uppercase tracking-[0.3em] font-medium opacity-40" style={{ color: themeColors.mainText }}>
                        {locationText}
                      </p>
                    </div>
                    <span className="text-[10px] opacity-20 italic">0{idx + 1}</span>
                  </div>
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
});

ProjectsSection.displayName = 'ProjectsSection';

export default ProjectsSection;