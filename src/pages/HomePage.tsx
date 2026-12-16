import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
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

gsap.registerPlugin(ScrollTrigger)

export function HomePage() {
  const pageRef = useRef<HTMLDivElement>(null)
  const location = useLocation()

  useEffect(() => {
    if (!location.hash) return
    const id = location.hash.replace('#', '')
    const timer = window.setTimeout(() => {
      const el = document.getElementById(id)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
      }
    }, 80)
    return () => window.clearTimeout(timer)
  }, [location.hash])

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced || !pageRef.current) return

    const ctx = gsap.context(() => {
      const sections = gsap.utils.toArray<HTMLElement>('section:not(#top)')
      sections.forEach((sec) => {
        gsap.from(sec, {
          y: 24,
          opacity: 0,
          duration: 0.65,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sec,
            start: 'top 86%',
            once: true,
          },
        })
      })
    }, pageRef)

    return () => ctx.revert()
  }, [])

  return (
    <div ref={pageRef}>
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
    </div>
  )
}
