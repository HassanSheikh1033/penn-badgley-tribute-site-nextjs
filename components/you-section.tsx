"use client"

import { useEffect, useRef, useState } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Book, Heart, Eye } from "lucide-react"
import Image from "next/image"
import s1 from '../assets/s1.jpg'
import s2 from '../assets/s2.jpg'
import s3 from '../assets/s3.webp'
import s4 from '../assets/s4.webp'
import s5 from '../assets/s5.webp'

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

export default function YouSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [activeTab, setActiveTab] = useState(0)

  const seasons = [
    {
      number: 1,
      title: "Beck",
      location: "New York",
      description: "Joe meets Beck at the bookstore and becomes obsessed",
      characters: ["Joe Goldberg", "Beck", "Peach", "Paco"],
      color: "bg-burgundy",
      image: s1,
    },
    {
      number: 2,
      title: "Love",
      location: "Los Angeles",
      description: "Joe moves to LA and meets Love Quinn, but she has secrets too",
      characters: ["Joe Goldberg", "Love Quinn", "Forty", "Delilah"],
      color: "bg-teal",
      image: s2,
    },
    {
      number: 3,
      title: "Madre Linda",
      location: "California Suburbs",
      description: "Joe and Love are married with a baby, but suburban life is complicated",
      characters: ["Joe Goldberg", "Love Quinn", "Marienne", "Henry"],
      color: "bg-gold",
      image: s3,
    },
    {
      number: 4,
      title: "London",
      location: "London, England",
      description: "Joe reinvents himself as a professor in London",
      characters: ["Joe Goldberg", "Kate", "Rhys", "Phoebe"],
      color: "bg-charcoal",
      image: s4,
    },
    {
      number: 5,
      title: "New York",
      location: "New York City, USA",
      description: "Three years after London, Joe—now living as Kate’s devoted husband and New York’s ‘Prince Charming’—returns to his old life when a mysterious playwright named Bronte reignites his darkest impulses.",
      characters: ["Joe Goldberg", "Kate Lockwood", "Bronte/Louise Flannery", "Reagan Lockwood"],
      color: "bg-olive",
      image: s5,
    }
    
  ]

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title animation
      gsap.fromTo(
        ".you-title",
        { scale: 0, rotation: -10 },
        {
          scale: 1,
          rotation: 0,
          duration: 1.5,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        },
      )

      // Tab animations
      gsap.fromTo(
        ".season-tab",
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".tabs-container",
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        },
      )

      // Easter egg: hidden shadows
      gsap.to(".shadow-effect", {
        opacity: 0.3,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  useEffect(() => {
    // Animate tab content change
    gsap.fromTo(".tab-content", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" })
  }, [activeTab])

  return (
    <section id="you-series" ref={sectionRef} className="py-20 bg-cream relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 opacity-5">
        <div className="shadow-effect absolute top-20 left-10 w-64 h-64 bg-charcoal rounded-full blur-3xl"></div>
        <div className="shadow-effect absolute bottom-20 right-10 w-48 h-48 bg-burgundy rounded-full blur-2xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="you-title text-6xl lg:text-8xl font-bold text-charcoal comic-font mb-6">
            YOU
            <span className="block text-burgundy text-4xl lg:text-5xl">Deep Dive</span>
          </h2>
          <p className="text-xl text-charcoal/70 max-w-3xl mx-auto comic-font">
            Explore Joe Goldberg's twisted journey through love, obsession, and murder
          </p>
        </div>

        {/* Season Tabs */}
        <div className="tabs-container mb-12">
          <div className="flex flex-wrap justify-center gap-4">
            {seasons.map((season, index) => (
              <button
                key={index}
                onClick={() => setActiveTab(index)}
                className={`season-tab px-6 py-3 rounded-full font-bold comic-font transition-all duration-300 transform hover:scale-105 ${
                  activeTab === index
                    ? `${season.color} text-cream shadow-lg`
                    : "bg-white text-charcoal hover:bg-gray-100"
                }`}
              >
                Season {season.number}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div className="tab-content">
          <div className="bg-white rounded-3xl p-8 shadow-2xl cartoon-border">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Season Image */}
              <div className="relative">
                <div className=" cartoon-border bg-cream p-6 rounded-2xl shadow-lg">
                  <Image
                    src={seasons[activeTab].image || "/placeholder.svg"}
                    alt={`Season ${seasons[activeTab].number}`}
                    width={400}
                    height={200}
                    className="rounded-xl max-h-[340px] object-cover"
                  />
                </div>
                {/* Floating icons */}
                <div className="absolute -top-4 -right-4 bg-burgundy text-cream p-3 rounded-full animate-pulse">
                  <Eye className="h-6 w-6" />
                </div>
                <div className="absolute -bottom-4 -left-4 bg-teal text-cream p-3 rounded-full animate-bounce">
                  <Book className="h-6 w-6" />
                </div>
              </div>

              {/* Season Details */}
              <div className="space-y-6">
                <div>
                  <h3 className="text-4xl font-bold text-charcoal comic-font mb-2">
                    Season {seasons[activeTab].number}: {seasons[activeTab].title}
                  </h3>
                  <p className="text-xl text-burgundy font-semibold comic-font">📍 {seasons[activeTab].location}</p>
                </div>

                <p className="text-lg text-charcoal/80 comic-font leading-relaxed">{seasons[activeTab].description}</p>

                {/* Characters */}
                <div>
                  <h4 className="text-2xl font-bold text-charcoal comic-font mb-4">Main Characters</h4>
                  <div className="grid grid-cols-2 gap-3">
                    {seasons[activeTab].characters.map((character, index) => (
                      <div
                        key={index}
                        className="bg-cream p-3 rounded-xl shadow-md cartoon-border hover:shadow-lg transition-shadow duration-300"
                      >
                        <p className="font-semibold text-charcoal comic-font text-center">{character}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Easter Egg Button */}
                <button className="bg-burgundy hover:bg-charcoal text-cream px-8 py-3 rounded-full font-bold comic-font transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 group">
                  <span className="flex items-center space-x-2">
                    <span>Find Hidden Clues</span>
                    <Heart className="h-5 w-5 group-hover:animate-pulse" />
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
