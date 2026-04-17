'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useWebBuilder } from '@/app/providers/WebBuilderProvider';
import { useThemeColors, useThemeFonts } from '@/app/hooks/useTheme';
import { TiptapRenderer } from '@/app/components/ui/TiptapRenderer';
import { ArrowUpRight, Instagram, Twitter, Linkedin, Facebook, ChevronDown } from 'lucide-react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export const Footer: React.FC = () => {
  const footerRef = useRef<HTMLElement>(null);
  const { site, services } = useWebBuilder();
  const themeColors = useThemeColors();
  const themeFonts = useThemeFonts();
  const [showDropdown, setShowDropdown] = useState(false);
  const [activeService, setActiveService] = useState<string | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.footer-stagger', {
        y: 50,
        opacity: 0,
        duration: 1.2,
        ease: 'power4.out',
        stagger: 0.1,
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top 80%',
        }
      });
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const business = site?.business;
  const currentYear = new Date().getFullYear();

  // Standard pages navigation (same as header)
  const defaultNavLinks = [
    { label: 'Home', url: '/' },
    { label: 'About', url: '/about-us' },
    { label: 'Services', url: '/services' },
    { label: 'Testimonials', url: '/testimonials' },
    { label: 'Projects', url: '/project-detail' },
    { label: 'Blog', url: '/blog' },
    { label: 'Contact', url: '/contact-us' },
  ];

  // Mapping Lucide icons to common platform names
  const getSocialIcon = (platform: string) => {
    const p = platform.toLowerCase();
    if (p.includes('instagram')) return <Instagram size={16} />;
    if (p.includes('twitter') || p.includes('x')) return <Twitter size={16} />;
    if (p.includes('linkedin')) return <Linkedin size={16} />;
    if (p.includes('facebook')) return <Facebook size={16} />;
    return <ArrowUpRight size={16} />;
  };

  return (
    <footer
      ref={footerRef}
      className="relative w-full pt-32 pb-12 overflow-hidden"
      style={{ backgroundColor: themeColors.darkPrimaryText }}
    >
      {/* Background Text Decor */}
      <div 
        className="absolute top-0 left-1/2 -translate-x-1/2 text-[20vw] font-bold opacity-[0.03] select-none pointer-events-none whitespace-nowrap"
        style={{ color: themeColors.lightPrimaryText, fontFamily: themeFonts.heading }}
      >
        {site?.business?.name || site?.name}
      </div>

      <div className="relative max-w-[1600px] mx-auto px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 mb-32">
          
          {/* Left: Brand Identity */}
          <div className="lg:col-span-5 space-y-12">
            <div className="footer-stagger">
              {site?.theme?.logoUrl ? (
                <img
                  src={site.theme.logoUrl}
                  alt="Logo"
                  className="h-10 w-auto object-contain brightness-0 invert mb-8"
                />
              ) : (
                <span className="text-3xl font-bold tracking-tighter uppercase" style={{ fontFamily: themeFonts.heading, color: themeColors.lightPrimaryText }}>
                  {site?.business?.name || site?.name}
                </span>
              )}
              
              <div className="max-w-sm text-lg font-light leading-relaxed opacity-60 mt-8" style={{ color: themeColors.lightPrimaryText }}>
                {typeof business?.description === 'object' ? (
                  <TiptapRenderer content={business.description} />
                ) : (
                  <p>{business?.description || site?.seo?.description}</p>
                )}
              </div>
            </div>

            {/* Newsletter Treatment */}
            <div className="footer-stagger max-w-sm">
              <p className="text-[10px] uppercase tracking-[0.3em] opacity-40 mb-4" style={{ color: themeColors.lightPrimaryText }}>Newsletter</p>
              <form className="relative group">
                <input
                  type="email"
                  placeholder="Email"
                  className="w-full bg-transparent border-b py-4 text-sm focus:outline-none transition-colors tracking-widest"
                  style={{ borderColor: `${themeColors.lightPrimaryText}20`, color: themeColors.lightPrimaryText }}
                  onFocus={(e) => e.currentTarget.style.borderColor = themeColors.lightPrimaryText}
                  onBlur={(e) => e.currentTarget.style.borderColor = `${themeColors.lightPrimaryText}20`}
                />
                <button className="absolute right-0 top-1/2 -translate-y-1/2 opacity-40 group-hover:opacity-100 transition-opacity" style={{ color: themeColors.lightPrimaryText }}>
                  <ArrowUpRight size={20} />
                </button>
              </form>
            </div>
          </div>

          {/* Right: Mega-Nav & Info */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-16">
            <div className="footer-stagger">
              <p className="text-[10px] uppercase tracking-[0.3em] opacity-40 mb-10" style={{ color: themeColors.lightPrimaryText }}>Pages</p>
              <nav className="flex flex-col gap-4">
                {defaultNavLinks.map((item) => (
                  <div key={item.label} className="relative">
                    {item.label === 'Serving Areas' ? (
                      <>
                        <button
                          onClick={() => setShowDropdown(!showDropdown)}
                          className="group flex items-center gap-4 text-xl font-medium opacity-60 hover:opacity-100 transition-all tracking-tight w-full"
                          style={{ fontFamily: themeFonts.heading, color: themeColors.lightPrimaryText }}
                        >
                          <span className="group-hover:translate-x-2 transition-transform">{item.label}</span>
                          <ChevronDown size={14} className={`transition-transform ${showDropdown ? 'rotate-180' : ''}`} />
                        </button>
                        {showDropdown && services && services.length > 0 && (
                          <div 
                            className="mt-2 py-2 pl-4 border-l"
                            style={{ borderColor: `${themeColors.lightPrimaryText}20` }}
                          >
                            <p className="text-[10px] uppercase tracking-[0.2em] opacity-40 mb-2" style={{ color: themeColors.lightPrimaryText }}>Services</p>
                            {services.map((service: any) => (
                              <div key={service.slug} className="relative">
                                <button
                                  onClick={() => setActiveService(activeService === service.slug ? null : service.slug)}
                                  className="block py-1 text-sm opacity-50 hover:opacity-100 transition-opacity w-full text-left"
                                  style={{ color: themeColors.lightPrimaryText }}
                                >
                                  {service.name}
                                </button>
                                {activeService === service.slug && service.serviceAreas && service.serviceAreas.length > 0 && (
                                  <div className="mt-1 pl-4 border-l" style={{ borderColor: `${themeColors.lightPrimaryText}10` }}>
                                    <p className="text-[10px] uppercase tracking-[0.2em] opacity-30 mb-1" style={{ color: themeColors.lightPrimaryText }}>Areas</p>
                                    {service.serviceAreas.map((area: any, idx: number) => (
                                      <Link
                                        key={idx}
                                        href={`/service/${service.slug}/service-areas/${area.city?.toLowerCase().replace(/\s+/g, '-')}${area.region ? '-' + area.region.toLowerCase().replace(/\s+/g, '') : ''}`}
                                        className="block py-1 text-xs opacity-40 hover:opacity-100 transition-opacity"
                                        style={{ color: themeColors.lightPrimaryText }}
                                        onClick={() => { setShowDropdown(false); setActiveService(null); }}
                                      >
                                        {area.city}
                                      </Link>
                                    ))}
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>
                        )}
                      </>
                    ) : (
                      <Link
                        href={item.url}
                        className="group flex items-center gap-4 text-xl font-medium opacity-60 hover:opacity-100 transition-all tracking-tight"
                        style={{ fontFamily: themeFonts.heading, color: themeColors.lightPrimaryText }}
                      >
                        <span className="group-hover:translate-x-2 transition-transform">{item.label}</span>
                      </Link>
                    )}
                  </div>
                ))}
              </nav>
            </div>

            <div className="footer-stagger flex flex-col justify-between">
              <div>
                <p className="text-[10px] uppercase tracking-[0.3em] opacity-40 mb-10" style={{ color: themeColors.lightPrimaryText }}>Contact</p>
                <div className="opacity-80 space-y-6 text-lg" style={{ color: themeColors.lightPrimaryText }}>
                  <p className="leading-snug">
                    {business?.address?.street}<br />
                    {business?.address?.city}, {business?.address?.state} {business?.address?.zipCode}
                  </p>
                  <div className="space-y-1">
                    <a href={`mailto:${business?.email}`} className="block hover:opacity-100 transition-opacity" style={{ color: themeColors.lightPrimaryText }}>{business?.email}</a>
                    <a href={`tel:${business?.phone}`} className="block hover:opacity-100 transition-opacity" style={{ color: themeColors.lightPrimaryText }}>{business?.phone}</a>
                  </div>
                </div>
              </div>

              {/* Dynamic Socials */}
              <div className="flex gap-4 mt-12">
                {site?.socialLinks?.map((link, i) => (
                  <a
                    key={i}
                    href={link.url}
                    className="w-10 h-10 rounded-full border flex items-center justify-center opacity-60 hover:opacity-100 transition-all"
                    style={{ borderColor: `${themeColors.lightPrimaryText}10`, color: themeColors.lightPrimaryText }}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {getSocialIcon(link.platform)}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Clean & Minimal */}
        <div className="footer-stagger pt-12 border-t flex flex-col md:flex-row justify-between items-center gap-8 text-[10px] uppercase tracking-[0.2em] opacity-30" style={{ borderColor: `${themeColors.lightPrimaryText}05`, color: themeColors.lightPrimaryText }}>
          <div className="flex gap-8">
            <Link href="/privacy-policy" className="hover:opacity-100 transition-opacity" style={{ color: themeColors.lightPrimaryText }}>Privacy Policy</Link>
            <Link href="/terms-of-service" className="hover:opacity-100 transition-opacity" style={{ color: themeColors.lightPrimaryText }}>Terms and Conditions</Link>
          </div>
          {site?.footer?.copyright ? (
            <TiptapRenderer content={site.footer.copyright} as="inline" />
          ) : (
            <p>© {currentYear} {site?.business?.name || site?.name}</p>
          )}
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="group flex items-center gap-2 hover:opacity-100 transition-opacity"
            style={{ color: themeColors.lightPrimaryText }}
          >
            Top <ArrowUpRight size={12} className="group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;