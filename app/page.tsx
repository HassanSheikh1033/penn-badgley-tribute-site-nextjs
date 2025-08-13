"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import HeroSection from "@/components/hero-section"
import AboutSection from "@/components/about-section"
import FilmographySection from "@/components/filmography-section"
import YouSection from "@/components/you-section"
import QuotesSection from "@/components/quotes-section"
import FanGallery from "@/components/fan-gallery"
import ContactSection from "@/components/contact-section"
import Navigation from "@/components/navigation"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

export default function HomePage() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (typeof window !== "undefined") {
      // Smooth scroll setup
      gsap.to(window, {
        scrollTo: { y: 0, autoKill: false },
        duration: 0,
      })

      // Page load animation
      gsap.fromTo(".page-container", { opacity: 0 }, { opacity: 1, duration: 1, ease: "power2.out" })
    }
  }, [])

  return (
    <div ref={containerRef} className="page-container min-h-screen bg-cream overflow-x-hidden">
      <Navigation />
      <HeroSection />
      <AboutSection />
      <FilmographySection />
      <YouSection />
      <QuotesSection />
      <FanGallery />
      <ContactSection />
    </div>
  )
}
