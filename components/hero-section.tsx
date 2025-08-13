"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { Coffee, Heart, BookOpen } from "lucide-react"
import Image from "next/image"
import you from '../assets/new.jpg'

export default function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null)
  const portraitRef = useRef<HTMLDivElement>(null)
  const bubbleRefs = useRef<HTMLDivElement[]>([])
  const coffeeRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Portrait animation
      gsap.fromTo(
        portraitRef.current,
        { scale: 0, rotation: -10, opacity: 0 },
        { scale: 1, rotation: 0, opacity: 1, duration: 1.5, ease: "back.out(1.7)", delay: 1 },
      )

      // Floating bubbles animation
      bubbleRefs.current.forEach((bubble, index) => {
        if (bubble) {
          gsap.fromTo(
            bubble,
            { y: 100, opacity: 0, scale: 0 },
            {
              y: 0,
              opacity: 1,
              scale: 1,
              duration: 1,
              delay: 1.5 + index * 0.3,
              ease: "bounce.out",
            },
          )

          // Continuous floating animation
          gsap.to(bubble, {
            y: -20,
            duration: 2 + index * 0.5,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          })
        }
      })

      // Coffee cup animation
      gsap.fromTo(
        coffeeRef.current,
        { x: -200, opacity: 0 },
        { x: 0, opacity: 1, duration: 1.5, delay: 2, ease: "power3.out" },
      )

      // Continuous coffee steam animation
      gsap.to(".steam", {
        y: -30,
        opacity: 0,
        duration: 2,
        repeat: -1,
        stagger: 0.3,
        ease: "power2.out",
      })

      // Parallax background
      gsap.to(".parallax-bg", {
        yPercent: -50,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      })
    }, heroRef)

    return () => ctx.revert()
  }, [])

  const quotes = ["Hello, you.", "I'm not a monster.", "Love is tricky.", "Books are better than people."]

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-burgundy via-burgundy to-charcoal"
    >
      {/* Parallax Background */}
      <div className="parallax-bg absolute inset-0 opacity-20">
        <div className="absolute inset-0  bg-cover bg-center">
          <Image
            src={you}
            alt="Parallax Background"
            width={1920}
            height={1080}
            className="object-cover"
/>
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Portrait */}
          <div ref={portraitRef} className="relative">
            <div className="cartoon-border bg-cream p-8 rounded-3xl shadow-2xl transform rotate-2">
              <Image
                src="https://i.pinimg.com/736x/c5/4f/4f/c54f4fad29b001bbfe8408bea237dd75.jpg"
                alt="Penn Badgley Cartoon Portrait"
                width={400}
                height={500}
                className="rounded-2xl"
              />
              {/* Floating hearts */}
              <div className="absolute -top-4 -right-4">
                <Heart className="h-8 w-8 text-teal animate-pulse" fill="currentColor" />
              </div>
              <div className="absolute -bottom-4 -left-4">
                <BookOpen className="h-8 w-8 text-gold animate-bounce" />
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-6xl lg:text-8xl font-bold text-cream comic-font leading-tight">
                Penn
                <span className="block text-teal">Badgley</span>
              </h1>
              <p className="text-xl text-cream/80 comic-font">Actor • Musician • Bookstore Stalker (Fictional)</p>
            </div>

            {/* Floating Quote Bubbles */}
            <div className="space-y-4">
              {quotes.map((quote, index) => (
                <div
                  key={index}
                  ref={(el) => {
                    if (el) bubbleRefs.current[index] = el
                  }}
                  className="speech-bubble bg-cream text-charcoal p-4 rounded-2xl shadow-lg max-w-xs ml-auto mr-auto lg:ml-0"
                  style={{ marginLeft: `${index * 20}px` }}
                >
                  <p className="font-semibold comic-font">"{quote}"</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Coffee Cup */}
        <div ref={coffeeRef} className="absolute bottom-10 left-10 lg:left-20">
          <div className="relative">
            <Coffee className="h-16 w-16 text-gold" />
            {/* Steam effects */}
            <div className="absolute -top-2 left-1/2 transform -translate-x-1/2">
              <div className="steam w-1 h-4 bg-cream/60 rounded-full"></div>
            </div>
            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 -ml-2">
              <div className="steam w-1 h-5 bg-cream/40 rounded-full"></div>
            </div>
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 ml-2">
              <div className="steam w-1 h-3 bg-cream/50 rounded-full"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-cream rounded-full flex justify-center">
          <div className="w-1 h-3 bg-cream rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  )
}
