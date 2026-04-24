import { AboutSection } from '@/components/landing/about-section'
import { ContactSection } from '@/components/landing/contact-section'
import { FaqSection } from '@/components/landing/faq-section'
import { FooterSection } from '@/components/landing/footer-section'
import { HeroSection } from '@/components/landing/hero-section'
import { Navigation } from '@/components/landing/navigation'
import { PricingSection } from '@/components/landing/pricing-section'
import { ProcessSection } from '@/components/landing/process-section'
import { ServicesSection } from '@/components/landing/services-section'
import { WorkSection } from '@/components/landing/work-section'
import { getSiteContent } from '@/lib/site-content'
import { getSiteUrl, siteConfig } from '@/lib/site-config'

export default function Home() {
  const content = getSiteContent()

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: content.brand.name,
    url: getSiteUrl(),
    email: content.brand.email,
    areaServed: content.brand.serviceArea,
    description: siteConfig.description,
    sameAs: [content.brand.whatsappUrl],
    serviceType: ['Website strategy', 'Website design', 'Frontend development', 'SEO foundations'],
  }

  return (
    <>
      <Navigation brand={content.brand} nav={content.nav} />
      <main id='main-content'>
        <HeroSection content={content.hero} />
        <ServicesSection content={content.services} />
        <WorkSection content={content.focus} />
        <ProcessSection content={content.process} />
        <AboutSection content={content.about} />
        <PricingSection content={content.pricing} />
        <FaqSection content={content.faq} />
        <ContactSection brand={content.brand} content={content.contact} />
      </main>
      <FooterSection brand={content.brand} footer={content.footer} nav={content.nav} />
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
    </>
  )
}
