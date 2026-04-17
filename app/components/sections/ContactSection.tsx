'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Page, BusinessHours } from '@/app/lib/types';
import { TiptapRenderer } from '@/app/components/ui/TiptapRenderer';
import { useThemeColors, useThemeFonts } from '@/app/hooks/useTheme';
import { useWebBuilder } from '@/app/providers/WebBuilderProvider';
import { cn } from '@/app/lib/utils';
import { ContactSideForm } from '@/app/components/ui/ContactSideForm';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const DAY_LABELS: Record<string, string> = {
  monday: 'Monday',
  tuesday: 'Tuesday',
  wednesday: 'Wednesday',
  thursday: 'Thursday',
  friday: 'Friday',
  saturday: 'Saturday',
  sunday: 'Sunday'
};

// Helper to check if Tiptap content has actual text
const hasTiptapContent = (content: any): boolean => {
  if (!content) return false;
  if (typeof content === 'string') return content.trim().length > 0;
  if (content.type === 'doc' && content.content) {
    return content.content.some((node: any) => {
      if (node.type === 'paragraph' && node.content) {
        return node.content.some((c: any) => c.type === 'text' && c.text?.trim());
      }
      return false;
    });
  }
  return false;
};

interface ContactSectionProps {
  contactSection: Page['contactSection'];
  className?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ contactSection, className }) => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const themeColors = useThemeColors();
  const themeFonts = useThemeFonts();
  const { site } = useWebBuilder();

  useEffect(() => {
    if (!contactSection?.enabled || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.contact-line', {
        scaleX: 0,
        transformOrigin: 'left',
        duration: 1.5,
        ease: 'power4.inOut',
        stagger: 0.2,
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' }
      });

      gsap.from('.reveal-item', {
        y: 30,
        duration: 1,
        ease: 'power3.out',
        stagger: 0.1,
        scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [contactSection]);

  if (!contactSection?.enabled) return null;

  const business = site?.business;
  const address = business?.address;
  const businessHours = business?.businessHours;

  const formatTime = (time: string) => {
    if (!time) return '';
    if (businessHours?.displayFormat === '12h') {
      const [hours, minutes] = time.split(':');
      const hour = parseInt(hours);
      const ampm = hour >= 12 ? 'pm' : 'am';
      const displayHour = hour % 12 || 12;
      return `${displayHour}:${minutes}${ampm}`;
    }
    return time;
  };

  return (
    <section
      ref={sectionRef}
      className={cn('relative w-full py-32 md:py-48 overflow-hidden', className)}
      style={{ backgroundColor: themeColors.pageBackground }}
    >
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
          
          <div className="lg:col-span-5 flex flex-col justify-between h-full">
            <div>
              <div className="reveal-item flex items-center gap-3 mb-10">
                <div className="w-8 h-[1px]" style={{ backgroundColor: themeColors.primaryButton }} />
                <span className="text-[10px] uppercase tracking-[0.4em] opacity-50" style={{ color: themeColors.mainText }}>Communication</span>
              </div>

              {hasTiptapContent(contactSection?.title) && (
                <h2
                  className="reveal-item text-6xl md:text-8xl font-bold tracking-tighter leading-[0.85] mb-12"
                  style={{ fontFamily: themeFonts.heading, color: themeColors.mainText }}
                >
                  <TiptapRenderer content={contactSection.title} as="inline" />
                </h2>
              )}

              {hasTiptapContent(contactSection?.description) && (
                <div className="reveal-item max-w-sm text-lg opacity-60 leading-relaxed mb-16" style={{ color: themeColors.mainText }}>
                  <TiptapRenderer content={contactSection.description} />
                </div>
              )}
            </div>

            <div className="space-y-12">
              <div className="reveal-item contact-line h-[1px] w-full" style={{ backgroundColor: `${themeColors.mainText}15` }} />
              
              <div className="flex flex-col sm:flex-row gap-12 sm:gap-20">
                {business?.email && (
                  <div className="reveal-item">
                    <span className="text-[10px] uppercase tracking-widest opacity-40 block mb-3" style={{ color: themeColors.mainText }}>Email</span>
                    <a href={`mailto:${business.email}`} className="text-xl font-medium border-b border-transparent hover:border-current transition-all" style={{ color: themeColors.mainText }}>
                      {business.email}
                    </a>
                  </div>
                )}
                {business?.phone && (
                  <div className="reveal-item">
                    <span className="text-[10px] uppercase tracking-widest opacity-40 block mb-3" style={{ color: themeColors.mainText }}>Phone</span>
                    <a href={`tel:${business.phone}`} className="text-xl font-medium border-b border-transparent hover:border-current transition-all" style={{ color: themeColors.mainText }}>
                      {business.phone}
                    </a>
                  </div>
                )}
              </div>

              <button
                onClick={() => setIsFormOpen(true)}
                className="reveal-item group relative flex items-center justify-between w-full py-8 border-t border-b transition-all overflow-hidden"
                style={{ borderColor: `${themeColors.mainText}15` }}
              >
                <span className="text-2xl font-bold tracking-tight" style={{ color: themeColors.mainText }}>Contact</span>
                <div 
                  className="w-12 h-12 rounded-full flex items-center justify-center transition-transform group-hover:rotate-45"
                  style={{ backgroundColor: themeColors.primaryButton }}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" style={{ stroke: themeColors.lightPrimaryText }} strokeWidth="2.5">
                    <path d="M7 17L17 7M17 7H7M17 7V17" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </button>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="lg:col-span-7 space-y-16">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="reveal-item">
                <span className="text-[10px] uppercase tracking-widest opacity-40 block mb-6" style={{ color: themeColors.mainText }}>Location</span>
                <p className="text-2xl font-medium leading-snug" style={{ color: themeColors.mainText, fontFamily: themeFonts.heading }}>
                  {address?.street && <>{address.street}<br /></>}
                  {address?.city}{address?.state && `, ${address.state}`}<br />
                  {address?.zipCode}
                </p>
              </div>

              {businessHours?.isEnabled && (
                <div className="reveal-item">
                  <span className="text-[10px] uppercase tracking-widest opacity-40 block mb-6" style={{ color: themeColors.mainText }}>Hours</span>
                  <div className="space-y-3">
                    {businessHours.hours.map((day) => (
                      <div key={day.day} className="flex justify-between items-center text-[11px] tracking-wide uppercase">
                        <span className="opacity-40" style={{ color: themeColors.mainText }}>{DAY_LABELS[day.day]}</span>
                        <span className="font-bold" style={{ color: themeColors.mainText }}>
                          {!day.isOpen ? 'Closed' : day.is24Hours ? '24/7' : 
                            day.timeRanges?.[0] ? `${formatTime(day.timeRanges[0].openTime)} — ${formatTime(day.timeRanges[0].closeTime)}` : 'Closed'}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* ✅ UPDATED MAP ONLY */}
            <div className="reveal-item relative aspect-[16/10] w-full rounded-sm overflow-hidden group border border-current/5" style={{ color: themeColors.mainText }}>
              {site?.business?.coordinates ? (
                <iframe
                  title="Studio Location"
                  width="100%"
                  height="100%"
                  frameBorder="0"
                  style={{ border: 0, filter: 'grayscale(1) invert(0.9) contrast(1.2) opacity(0.8)' }}
                  src={`https://maps.google.com/maps?q=${site.business.coordinates.latitude},${site.business.coordinates.longitude}&z=14&output=embed`}
                  allowFullScreen
                  loading="lazy"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-current/5">
                  <span className="text-[10px] uppercase tracking-[0.3em] opacity-30">Map Data Restricted</span>
                </div>
              )}
              <div 
                className="absolute inset-0 pointer-events-none"
                style={{ boxShadow: `inset 0 0 0 1px ${themeColors.lightPrimaryText}10` }}
              />
            </div>
          </div>

        </div>
      </div>

      <ContactSideForm isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} />
    </section>
  );
};

export default ContactSection;