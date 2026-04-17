'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useWebBuilder } from '@/app/providers/WebBuilderProvider';
import { useThemeColors, useThemeFonts } from '@/app/hooks/useTheme';
import { cn } from '@/app/lib/utils';
import gsap from 'gsap';
import { ChevronDown } from 'lucide-react';

export const Header: React.FC = () => {
  const { site, services } = useWebBuilder();
  const themeColors = useThemeColors();
  const themeFonts = useThemeFonts();
  const headerRef = useRef<HTMLElement>(null);
  const menuOverlayRef = useRef<HTMLDivElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [activeService, setActiveService] = useState<string | null>(null);

  // Scroll effect for glassmorphism header
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isMenuOpen) {
      gsap.to(menuOverlayRef.current, {
        clipPath: 'circle(150% at 95% 5%)',
        duration: 1.2,
        ease: 'power3.inOut',
      });
      gsap.fromTo('.nav-item-large', 
        { y: 60, opacity: 0 }, 
        { y: 0, opacity: 1, stagger: 0.1, duration: 1, ease: 'power4.out', delay: 0.3 }
      );
    } else {
      gsap.to(menuOverlayRef.current, {
        clipPath: 'circle(0% at 95% 5%)',
        duration: 0.8,
        ease: 'power3.inOut',
      });
    }
  }, [isMenuOpen]);

  const businessName = site?.business?.name || site?.name;

  // Standard pages navigation
  const defaultNavLinks = [
    { label: 'Home', url: '/' },
    { label: 'About', url: '/about-us' },
    { label: 'Services', url: '/services' },
    { label: 'Serving Areas', url: '/serving-areas' },
    { label: 'Testimonials', url: '/testimonials' },
    { label: 'Projects', url: '/project-detail' },
    { label: 'Blog', url: '/blog' },
    { label: 'Contact', url: '/contact-us' },
  ];

  // Use default navigation links (pages only, no social media)
  const displayLinks = defaultNavLinks;

  // Type for navigation links
  type NavLink = { label: string; url: string };

  return (
    <>
      <header
        ref={headerRef}
        className={cn(
          "fixed top-0 left-0 w-full z-[100] px-6 md:px-12 transition-all duration-500 ease-out",
          scrolled 
            ? "py-4 backdrop-blur-md" 
            : "py-8 bg-transparent"
        )}
        style={{ 
          backgroundColor: scrolled ? `${themeColors.pageBackground}80` : 'transparent'
        }}
      >
        <div className="max-w-[1800px] mx-auto flex items-center justify-between">
          {/* LEFT - Logo/Business Name */}
          <Link 
            href="/"
            className="text-sm uppercase tracking-[0.3em] font-light z-[110] transition-opacity hover:opacity-70"
            style={{ 
              color: themeColors.lightPrimaryText,
              fontFamily: themeFonts.heading
            }}
          >
            {businessName}
          </Link>
          
          {/* CENTER - Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {displayLinks.slice(0, 5).map((link: NavLink) => (
              <div key={link.label} className="relative" ref={link.label === 'Serving Areas' ? dropdownRef : undefined}>
                {link.label === 'Serving Areas' ? (
                  <>
                    <button
                      onClick={() => setShowDropdown(!showDropdown)}
                      onMouseEnter={() => setShowDropdown(true)}
                      className="text-[11px] uppercase tracking-[0.25em] font-light transition-all duration-300 hover:tracking-[0.3em] flex items-center gap-1"
                      style={{ color: themeColors.lightPrimaryText }}
                    >
                      {link.label}
                      <ChevronDown size={12} className={cn("transition-transform", showDropdown && "rotate-180")} />
                    </button>
                    {showDropdown && services && services.length > 0 && (
                      <div 
                        className="absolute top-full left-0 mt-2 py-4 px-2 min-w-[400px] rounded-lg shadow-2xl z-[100]"
                        style={{ backgroundColor: scrolled ? `${themeColors.pageBackground}f0` : `${themeColors.pageBackground}e0`, backdropFilter: 'blur(10px)' }}
                        onMouseLeave={() => { setShowDropdown(false); setActiveService(null); }}
                      >
                        <div className="flex gap-4">
                          {/* Services Column */}
                          <div className="flex-1">
                            <p className="px-3 py-2 text-[10px] uppercase tracking-[0.2em] opacity-50 border-b mb-2" style={{ color: themeColors.lightPrimaryText, borderColor: `${themeColors.lightPrimaryText}10` }}>Services</p>
                            {services.map((service: any) => (
                              <button
                                key={service.slug}
                                onMouseEnter={() => setActiveService(service.slug)}
                                onClick={() => { setActiveService(service.slug); }}
                                className={`block w-full text-left px-3 py-2 text-sm hover:opacity-70 transition-opacity rounded ${activeService === service.slug ? 'bg-white/10' : ''}`}
                                style={{ color: themeColors.lightPrimaryText }}
                              >
                                {service.name}
                              </button>
                            ))}
                          </div>
                          {/* Areas Column */}
                          <div className="flex-1 border-l" style={{ borderColor: `${themeColors.lightPrimaryText}10` }}>
                            {activeService && (services.find((s: any) => s.slug === activeService)?.serviceAreas?.length ?? 0) > 0 ? (
                              <>
                                <p className="px-3 py-2 text-[10px] uppercase tracking-[0.2em] opacity-50 border-b mb-2" style={{ color: themeColors.lightPrimaryText, borderColor: `${themeColors.lightPrimaryText}10` }}>
                                  {services.find((s: any) => s.slug === activeService)?.name} Areas
                                </p>
                                {services.find((s: any) => s.slug === activeService)?.serviceAreas?.map((area: any, idx: number) => (
                                  <Link
                                    key={idx}
                                    href={`/service/${activeService}/service-areas/${area.city?.toLowerCase().replace(/\s+/g, '-')}${area.region ? '-' + area.region.toLowerCase().replace(/\s+/g, '') : ''}`}
                                    className="block px-3 py-1.5 text-xs hover:opacity-70 transition-opacity"
                                    style={{ color: themeColors.lightPrimaryText }}
                                    onClick={() => setShowDropdown(false)}
                                  >
                                    {area.city}
                                  </Link>
                                ))}
                              </>
                            ) : (
                              <div className="flex items-center justify-center h-full opacity-30">
                                <p className="text-[10px] uppercase tracking-[0.2em]" style={{ color: themeColors.lightPrimaryText }}>Hover a service</p>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    )}
                  </>
                ) : (
                  <Link
                    href={link.url === '#' ? '/' : link.url}
                    className="text-[11px] uppercase tracking-[0.25em] font-light transition-all duration-300 hover:tracking-[0.3em]"
                    style={{ color: themeColors.lightPrimaryText }}
                  >
                    {link.label}
                  </Link>
                )}
              </div>
            ))}
          </nav>
          
        </div>
      </header>
    </>
  );
};
