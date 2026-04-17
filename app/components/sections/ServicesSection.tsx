'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { Page } from '@/app/lib/types';
import { TiptapRenderer } from '@/app/components/ui/TiptapRenderer';
import { getImageSrc, cn } from '@/app/lib/utils';
import { useWebBuilder } from '@/app/providers/WebBuilderProvider';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import { useThemeColors, useThemeFonts } from '@/app/hooks/useTheme';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface ServicesSectionProps {
  servicesSection: Page['servicesSection'];
  className?: string;
}

// CometCard-style Service Card Component
const ServiceCard: React.FC<{
  service: any;
  index: number;
  themeFonts: any;
  themeColors: any;
}> = ({ service, index, themeFonts, themeColors }) => {
  const cardRef = useRef<HTMLAnchorElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -10;
    const rotateY = ((x - centerX) / centerX) * 10;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
  };

  return (
    <Link
      ref={cardRef}
      href={`/service/${service.slug || service.id || index}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="service-card group flex w-full cursor-pointer flex-col items-stretch rounded-[16px] border p-2 saturate-0 transition-all duration-300 hover:saturate-100 md:p-4 shadow-lg"
      aria-label={`View ${service.name}`}
      style={{
        borderColor: `${themeColors.mainText}20`,
        backgroundColor: themeColors.pageBackground,
        transformStyle: 'preserve-3d',
        transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
        opacity: 1,
        transition: 'transform 0.1s ease-out, filter 0.3s ease',
      }}>
      <div className="mx-2 flex-1">
        <div className="relative mt-2 aspect-[3/4] w-full overflow-hidden rounded-[12px]">
          <img
            loading="lazy"
            className="absolute inset-0 h-full w-full rounded-[12px] object-cover contrast-75 transition-all duration-500 group-hover:contrast-100 group-hover:scale-105"
            style={{ backgroundColor: themeColors.sectionBackground, boxShadow: `0px 5px 6px 0px ${themeColors.darkPrimaryText}08` }}
            alt={service.name}
            src={getImageSrc(service.thumbnailImage?.url || service.thumbnailImage)}
          />
          {/* Gradient overlay */}
          <div 
            className="absolute inset-0 rounded-[12px]"
            style={{ background: `linear-gradient(to top, ${themeColors.pageBackground}60, transparent, transparent)` }}
          />
        </div>
      </div>
      <div 
        className="mt-2 flex flex-shrink-0 items-center justify-between p-4"
        style={{ color: themeColors.mainText, fontFamily: themeFonts.body }}
      >
        <div 
          className="text-sm font-medium truncate max-w-[70%]"
          style={{ fontFamily: themeFonts.heading }}
        >
          {service.name}
        </div>
        <div 
          className="text-xs opacity-70"
          style={{ color: themeColors.secondaryText }}
        >
          #{String(index + 1).padStart(2, '0')}
        </div>
      </div>
    </Link>
  );
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({ servicesSection, className }) => {
  const { services } = useWebBuilder();
  const sectionRef = useRef<HTMLElement>(null);
  const themeColors = useThemeColors();
  const themeFonts = useThemeFonts();

  useEffect(() => {
    if (!servicesSection?.enabled || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.service-card', {
        y: 80,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.services-grid',
          start: 'top 85%',
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [servicesSection?.enabled]);

  if (!servicesSection?.enabled || services.length === 0) return null;

  // Take first 6 services
  const displayServices = services.slice(0, 6);

  return (
    <section
      ref={sectionRef}
      className={cn('relative w-full py-20', className)}
      style={{ backgroundColor: themeColors.pageBackground }}
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="mb-12 text-center">
          {servicesSection.title && (
            <h2 
              className="text-4xl md:text-5xl font-bold mb-4"
              style={{ fontFamily: themeFonts.heading, color: themeColors.mainText }}
            >
              <TiptapRenderer content={servicesSection.title} />
            </h2>
          )}
          {servicesSection.description && (
            <div 
              className="text-lg max-w-2xl mx-auto"
              style={{ color: themeColors.mainText }}
            >
              <TiptapRenderer content={servicesSection.description} />
            </div>
          )}
        </div>

        {/* Services Grid - CometCard Style */}
        <div className="services-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {displayServices.map((service, index) => (
            <ServiceCard 
              key={service._id}
              service={service}
              index={index}
              themeFonts={themeFonts}
              themeColors={themeColors}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;