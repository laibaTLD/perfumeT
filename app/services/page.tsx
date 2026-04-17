'use client';

import { useWebBuilder } from '@/app/providers/WebBuilderProvider';
import { Page } from '@/app/lib/types';
import { Header } from '@/app/components/layout/Header';
import { Footer } from '@/app/components/layout/Footer';
import { HeroSection } from '@/app/components/sections/HeroSection';
import { ServicesSection } from '@/app/components/sections/ServicesSection';
import { ServiceHighlightsSection } from '@/app/components/sections/ServiceHighlightsSection';
import { CTASection } from '@/app/components/sections/CTASection';
import { TestimonialsSection } from '@/app/components/sections/TestimonialsSection';
import { FAQSection } from '@/app/components/sections/FAQSection';
import { ServingAreasSection } from '@/app/components/sections/ServingAreasSection';

export default function ServicesPage() {
  const { site, pages, loading, error } = useWebBuilder();

  // Get theme colors from site
  const themeColors = {
    primary: site?.theme?.darkPrimaryColor,
    secondary: site?.theme?.darkSecondaryColor,
    accent: site?.theme?.lightPrimaryColor,
    mainText: site?.theme?.darkPrimaryColor,
    secondaryText: site?.theme?.darkSecondaryColor,
    pageBackground: site?.theme?.pageBackgroundColor,
    sectionBackground: site?.theme?.sectionBackgroundColorLight,
    cardBackground: site?.theme?.cardBackgroundColorLight,
    primaryButton: site?.theme?.primaryButtonColorLight,
    hoverActive: site?.theme?.hoverActiveColorLight,
    inactive: site?.theme?.inactiveColorLight,
  };

  // Get theme fonts from site
  const themeFonts = {
    heading: site?.theme?.headingFont,
    body: site?.theme?.bodyFont,
  };

  if (loading && !site) {
    return (
      <div 
        className="min-h-screen flex items-center justify-center"
        style={{ backgroundColor: themeColors.pageBackground }}
      >
        <div 
          className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2"
          style={{ 
            borderTopColor: themeColors.primaryButton,
            borderBottomColor: themeColors.primaryButton
          }}
        ></div>
      </div>
    );
  }

  if (error && !site) {
    return (
      <div 
        className="min-h-screen flex items-center justify-center p-4"
        style={{ backgroundColor: themeColors.pageBackground }}
      >
        <div 
          className="p-6 rounded-lg max-w-lg text-center"
          style={{ 
            backgroundColor: `${themeColors.secondary}20`,
            borderColor: themeColors.secondary,
            borderWidth: '1px'
          }}
        >
          <h2 
            className="text-xl font-bold mb-2"
            style={{ 
              color: themeColors.secondary,
              fontFamily: themeFonts.heading
            }}
          >
            —
          </h2>
          <p 
            style={{ 
              color: themeColors.secondary,
              fontFamily: themeFonts.body
            }}
          >
            {error}
          </p>
        </div>
      </div>
    );
  }

  // Find services page
  const servicesPage = pages.find((p: Page) => p.pageType === 'service-list');
  const displayPage = servicesPage;

  if (!displayPage) {
    return (
      <div 
        className="min-h-screen flex flex-col items-center justify-center p-4"
        style={{ backgroundColor: themeColors.pageBackground }}
      >
        <h2 
          className="text-2xl font-bold mb-4"
          style={{ 
            color: themeColors.mainText,
            fontFamily: themeFonts.heading
          }}
        >
          —
        </h2>
      </div>
    );
  }

  return (
    <div 
      className="min-h-screen"
      style={{ 
        backgroundColor: themeColors.pageBackground,
        fontFamily: themeFonts.body
      }}
    >
      <Header />

      <main>
        <HeroSection hero={displayPage.hero} />

        <ServicesSection servicesSection={displayPage.servicesSection} />

        <CTASection ctaSection={displayPage.ctaSection} />

        <TestimonialsSection testimonialsSection={displayPage.testimonialsSection} />

        <ServingAreasSection />

        <FAQSection faqSection={displayPage.faqSection} />
      </main>

      <Footer />
    </div>
  );
}
