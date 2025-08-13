"use client"

import { useEffect, useRef, useState } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Quote, Volume2, Heart } from "lucide-react"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

export default function QuotesSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [currentQuote, setCurrentQuote] = useState(0)

  const quotes = [
    {
      text: "Hello, you.",
      context: "Joe's signature greeting",
      season: "All Seasons",
      icon: "👋",
      color: "bg-burgundy",
    },
    {
      text: "I'm not a monster. I'm just ahead of the curve.",
      context: "Joe justifying his actions",
      season: "Season 1",
      icon: "🎭",
      color: "bg-teal",
    },
    {
      text: "Love is tricky. It's not always what you think it is.",
      context: "Joe's philosophy on love",
      season: "Season 2",
      icon: "💔",
      color: "bg-gold",
    },
    {
      text: "Books are better than people. They don't judge you.",
      context: "Joe at the bookstore",
      season: "Season 1",
      icon: "📚",
      color: "bg-charcoal",
    },
    {
      text: "Sometimes love means doing things you don't want to do.",
      context: "Joe's twisted logic",
      season: "Season 3",
      icon: "🖤",
      color: "bg-burgundy",
    },
    {
      text: "You're going to think I'm a monster, but I'm not.",
      context: "Joe's internal monologue",
      season: "Season 4",
      icon: "🎪",
      color: "bg-teal",
    },
  ]

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title animation
      gsap.fromTo(
        ".quotes-title",
        { y: 100, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        },
      )

      // Quote cards animation
      gsap.fromTo(
        ".quote-card",
        { scale: 0, rotation: -10, opacity: 0 },
        {
          scale: 1,
          rotation: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: ".quotes-grid",
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        },
      )

      // Floating animation for speech bubbles
      gsap.to(".quote-bubble", {
        y: -10,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: 0.3,
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const playQuote = (index: number) => {
    setCurrentQuote(index)
    // Animate the selected quote
    gsap.fromTo(
      `.quote-${index}`,
      { scale: 1 },
      { scale: 1.1, duration: 0.3, yoyo: true, repeat: 1, ease: "power2.inOut" },
    )
  }

  return (
    <section
      id="quotes"
      ref={sectionRef}
      className="py-20 bg-gradient-to-br from-charcoal via-burgundy to-charcoal relative overflow-hidden"
    >
      {/* Background decorations */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-32 h-32 bg-teal rounded-full animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-24 h-24 bg-gold rounded-full animate-bounce"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-cream rounded-full animate-ping"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="quotes-title text-5xl lg:text-7xl font-bold text-cream comic-font mb-6">Iconic Quotes</h2>
          <p className="text-xl text-cream/80 max-w-3xl mx-auto comic-font">
            The most memorable lines from Joe Goldberg's twisted mind
          </p>
        </div>

        {/* Featured Quote */}
        <div className="mb-16">
          <div className="bg-cream rounded-3xl p-8 shadow-2xl cartoon-border max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-6xl mb-4">{quotes[currentQuote].icon}</div>
              <blockquote className="text-3xl lg:text-4xl font-bold text-charcoal comic-font mb-6 leading-relaxed">
                "{quotes[currentQuote].text}"
              </blockquote>
              <div className="flex items-center justify-center space-x-4 text-charcoal/70">
                <span className="comic-font font-semibold">{quotes[currentQuote].context}</span>
                <span className="bg-burgundy text-cream px-3 py-1 rounded-full text-sm font-semibold">
                  {quotes[currentQuote].season}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Quotes Grid */}
        <div className="quotes-grid grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {quotes.map((quote, index) => (
            <div
              key={index}
              className={`quote-card quote-${index} quote-bubble cursor-pointer group`}
              onClick={() => playQuote(index)}
            >
              <div
                className={`${quote.color} p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform group-hover:scale-105`}
              >
                <div className="flex items-start space-x-4">
                  <div className="text-3xl">{quote.icon}</div>
                  <div className="flex-1">
                    <blockquote className="text-cream font-semibold comic-font mb-3 leading-relaxed">
                      "{quote.text}"
                    </blockquote>
                    <div className="flex items-center justify-between">
                      <span className="text-cream/80 text-sm comic-font">{quote.season}</span>
                      <button className="bg-cream/20 hover:bg-cream/30 text-cream p-2 rounded-full transition-colors duration-300">
                        <Volume2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Elements */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center space-x-4 bg-cream/10 backdrop-blur-md rounded-full px-8 py-4">
            <Quote className="h-6 w-6 text-teal" />
            <span className="text-cream comic-font font-semibold">Click any quote to hear it in Joe's voice</span>
            <Heart className="h-6 w-6 text-gold animate-pulse" />
          </div>
        </div>
      </div>
    </section>
  )
}
