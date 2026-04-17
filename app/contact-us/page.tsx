'use client';

import { useEffect, useState } from 'react';
import { ContactSection } from '@/app/components/sections/ContactSection';
import { Header } from '@/app/components/layout/Header';
import { Footer } from '@/app/components/layout/Footer';
import { useWebBuilder } from '@/app/providers/WebBuilderProvider';

export default function ContactPage() {
  const { site, pages } = useWebBuilder();
  
  // Find contact page from pages array
  const contactPage = pages.find(p => p.pageType === 'contact' || p.slug === 'contact-us');

  // Debug: log what's available
  console.log('[ContactPage] pages:', pages);
  console.log('[ContactPage] contactPage:', contactPage);
  console.log('[ContactPage] contactPage?.contactSection:', contactPage?.contactSection);
  console.log('[ContactPage] site?.contactSection:', site?.contactSection);

  // Use page contactSection first, fallback to site contactSection
  const contactSection = contactPage?.contactSection || site?.contactSection || {
    enabled: true,
    showForm: true,
    showMap: true,
    showContactInfo: true,
  };
  
  console.log('[ContactPage] final contactSection:', contactSection);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <Header />

      {/* Main Content - Contact Section */}
      <main className="flex-1">
        <ContactSection contactSection={contactSection} />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
