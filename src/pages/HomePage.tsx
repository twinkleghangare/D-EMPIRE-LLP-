import { SeoHead } from '@/components/seo/SeoHead'
import { VelocityMarquee } from '@/components/ui/VelocityMarquee'
import { AboutSection } from '@/components/sections/AboutSection'
import { ContactSection } from '@/components/sections/ContactSection'
import { EcosystemBeamSection } from '@/components/sections/EcosystemBeamSection'
import { FaqSection } from '@/components/sections/FaqSection'
import { HeroSection } from '@/components/sections/HeroSection'
import { InstagramSection } from '@/components/sections/InstagramSection'
import { InteractiveLabSection } from '@/components/sections/InteractiveLabSection'
import { PortfolioSection } from '@/components/sections/PortfolioSection'
import { PricingSection } from '@/components/sections/PricingSection'
import { ProcessSection } from '@/components/sections/ProcessSection'
import { ServicesBentoSection } from '@/components/sections/ServicesBentoSection'
import { TestimonialsSection } from '@/components/sections/TestimonialsSection'
import { WhyChooseUsSection } from '@/components/sections/WhyChooseUsSection'

export function HomePage() {
  return (
    <>
      <SeoHead
        title="D EMPIRE LLP — Digital Solutions for Business Growth | Pune"
        description="D EMPIRE LLP builds responsive websites, Android apps, custom billing software, NFC business cards, and digital marketing systems from Hadapsar, Pune."
        path="/"
      />
      <HeroSection />
      <VelocityMarquee />
      <EcosystemBeamSection />
      <ServicesBentoSection />
      <InteractiveLabSection />
      <AboutSection />
      <WhyChooseUsSection />
      <PortfolioSection />
      <ProcessSection />
      <TestimonialsSection />
      <PricingSection />
      <InstagramSection />
      <FaqSection />
      <ContactSection />
    </>
  )
}
