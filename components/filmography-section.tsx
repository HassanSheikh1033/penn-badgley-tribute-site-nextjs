"use client"

import { useEffect, useRef, useState } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { ChevronLeft, ChevronRight, Star, Calendar } from "lucide-react"
import Image from "next/image"
import gg from '../assets/gg.jpg'
import ea from '../assets/ea.jpg'
import s5 from '../assets/s5.webp'

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

export default function FilmographySection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const carouselRef = useRef<HTMLDivElement>(null)
  const [currentIndex, setCurrentIndex] = useState(0)

  const filmography = [
    {
      title: "Gossip Girl",
      year: "2007-2012",
      role: "Dan Humphrey",
      type: "TV Series",
      rating: "7.4",
      description: "The outsider from Brooklyn navigating Manhattan's elite",
      image: gg,
    },
    {
      title: "Easy A",
      year: "2010",
      role: "Woodchuck Todd",
      type: "Movie",
      rating: "7.0",
      description: "Supporting role in this teen comedy hit",
      image: ea,
    },
    {
      title: "YOU",
      year: "2018-2024",
      role: "Joe Goldberg",
      type: "TV Series",
      rating: "7.7",
      description: "The charming bookstore manager with a dark obsession",
      image: s5,
    },
  ]

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Section title animation
      gsap.fromTo(
        ".filmography-title",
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

      // Cards animation
      gsap.fromTo(
        ".film-card",
        { y: 100, opacity: 0, scale: 0.8 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.8,
          stagger: 0.2,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: carouselRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        },
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % filmography.length)
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + filmography.length) % filmography.length)
  }

  return (
    <section
      id="filmography"
      ref={sectionRef}
      className="py-20 bg-gradient-to-br from-burgundy to-charcoal relative overflow-hidden"
    >
      {/* Background decorations */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 right-20 w-40 h-40 bg-teal rounded-full"></div>
        <div className="absolute bottom-20 left-20 w-32 h-32 bg-gold rounded-full"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="filmography-title text-5xl lg:text-7xl font-bold text-cream comic-font mb-6">Filmography</h2>
          <p className="text-xl text-cream/80 max-w-3xl mx-auto comic-font">
            From teen drama to psychological thriller - Penn's versatile acting journey
          </p>
        </div>

        <div ref={carouselRef} className="relative">
          {/* Navigation buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 z-20 bg-teal hover:bg-gold text-charcoal p-3 rounded-full shadow-lg transition-colors duration-300"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 z-20 bg-teal hover:bg-gold text-charcoal p-3 rounded-full shadow-lg transition-colors duration-300"
          >
            <ChevronRight className="h-6 w-6" />
          </button>

          {/* Carousel */}
          <div className="overflow-hidden rounded-3xl">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {filmography.map((film, index) => (
                <div key={index} className="film-card w-full flex-shrink-0">
                  <div className="bg-cream rounded-3xl p-8 mx-4 shadow-2xl cartoon-border">
                    <div className="grid lg:grid-cols-2 gap-8 items-center">
                      {/* Poster */}
                      <div className="relative group">
                        <div className="cartoon-border bg-white p-4 rounded-2xl shadow-lg transform group-hover:scale-105 transition-transform duration-300">
                          <Image
                            src={film.image || "/placeholder.svg"}
                            alt={film.title}
                            width={300}
                            height={400}
                            className="rounded-xl"
                          />
                        </div>
                        {/* Floating rating */}
                        <div className="absolute -top-4 -right-4 bg-gold text-charcoal px-3 py-2 rounded-full shadow-lg">
                          <div className="flex items-center space-x-1">
                            <Star className="h-4 w-4 fill-current" />
                            <span className="font-bold">{film.rating}</span>
                          </div>
                        </div>
                      </div>

                      {/* Details */}
                      <div className="space-y-6">
                        <div>
                          <h3 className="text-4xl font-bold text-charcoal comic-font mb-2">{film.title}</h3>
                          <div className="flex items-center space-x-4 text-charcoal/70">
                            <div className="flex items-center space-x-2">
                              <Calendar className="h-5 w-5" />
                              <span className="comic-font font-semibold">{film.year}</span>
                            </div>
                            <span className="bg-burgundy text-cream px-3 py-1 rounded-full text-sm font-semibold">
                              {film.type}
                            </span>
                          </div>
                        </div>

                        <div className="space-y-3">
                          <p className="text-2xl font-bold text-burgundy comic-font">Role: {film.role}</p>
                          <p className="text-lg text-charcoal/80 comic-font leading-relaxed">{film.description}</p>
                        </div>

                        <button className="bg-burgundy hover:bg-charcoal text-cream px-8 py-3 rounded-full font-bold comic-font transition-colors duration-300 shadow-lg hover:shadow-xl transform hover:scale-105">
                          Learn More
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dots indicator */}
          <div className="flex justify-center mt-8 space-x-3">
            {filmography.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-4 h-4 rounded-full transition-colors duration-300 ${
                  index === currentIndex ? "bg-teal" : "bg-cream/50"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
