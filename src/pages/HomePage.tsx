import { SectionHatch } from '@/components/motion/SectionHatch'
import { SeoHead } from '@/components/seo/SeoHead'
import { AboutSection } from '@/components/sections/AboutSection'
import { AiAutomationSection } from '@/components/sections/AiAutomationSection'
import { BlogPreviewSection } from '@/components/sections/BlogPreviewSection'
import { ContactSection } from '@/components/sections/ContactSection'
import { FaqSection } from '@/components/sections/FaqSection'
import { HeroSection } from '@/components/sections/HeroSection'
import { PortfolioSection } from '@/components/sections/PortfolioSection'
import { PricingSection } from '@/components/sections/PricingSection'
import { ProcessSection } from '@/components/sections/ProcessSection'
import { ServicesBentoSection } from '@/components/sections/ServicesBentoSection'
import { TechStackSection } from '@/components/sections/TechStackSection'
import { TestimonialsSection } from '@/components/sections/TestimonialsSection'
import { WhyChooseUsSection } from '@/components/sections/WhyChooseUsSection'

export function HomePage() {
  return (
    <>
      <SeoHead
        title="D EMPIRE LLP — Digital Solutions & AI Automation | Pune"
        description="D EMPIRE LLP builds responsive websites, Android apps, AI project assistants, automated lead workflows, custom billing software, and NFC smart cards from Hadapsar, Pune."
        path="/"
      />
      <HeroSection />
      <SectionHatch />
      <AboutSection />
      <AiAutomationSection />
      <SectionHatch />
      <ServicesBentoSection />
      <WhyChooseUsSection />
      <ProcessSection />
      <SectionHatch />
      <PortfolioSection />
      <TechStackSection />
      <SectionHatch />
      <PricingSection />
      <TestimonialsSection />
      <SectionHatch />
      <FaqSection />
      <BlogPreviewSection />
      <SectionHatch />
      <ContactSection />
    </>
  )
}
