"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Calendar, Music, Tv, Award } from "lucide-react"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

export default function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const timelineRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Timeline items animation
      gsap.fromTo(
        ".timeline-item",
        { x: -100, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: timelineRef.current,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse",
          },
        },
      )

      // Icon hover animations
      gsap.set(".timeline-icon", { scale: 1 })

      document.querySelectorAll(".timeline-item").forEach((item) => {
        const icon = item.querySelector(".timeline-icon")

        item.addEventListener("mouseenter", () => {
          gsap.to(icon, { scale: 1.3, rotation: 360, duration: 0.5, ease: "back.out(1.7)" })
        })

        item.addEventListener("mouseleave", () => {
          gsap.to(icon, { scale: 1, rotation: 0, duration: 0.3, ease: "power2.out" })
        })
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const timelineData = [
    {
      year: "1986",
      title: "Born in Baltimore",
      description: "Penn Dayton Badgley enters the world",
      icon: Calendar,
      color: "text-teal",
    },
    {
      year: "2007",
      title: "Gossip Girl Era",
      description: "Becomes Dan Humphrey, the outsider looking in",
      icon: Tv,
      color: "text-gold",
    },
    {
      year: "2012",
      title: "Music Career",
      description: "Forms the band MOTHXR, exploring his musical side",
      icon: Music,
      color: "text-teal",
    },
    {
      year: "2018",
      title: "YOU Begins",
      description: "Transforms into Joe Goldberg, the charming stalker",
      icon: Award,
      color: "text-burgundy",
    },
  ]

  return (
    <section id="about" ref={sectionRef} className="py-20 bg-cream relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-32 h-32 bg-burgundy rounded-full"></div>
        <div className="absolute bottom-20 right-10 w-24 h-24 bg-teal rounded-full"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-gold rounded-full"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-5xl lg:text-7xl font-bold text-charcoal comic-font mb-6">About Penn</h2>
          <p className="text-xl text-charcoal/70 max-w-3xl mx-auto comic-font">
            From Baltimore to Brooklyn, from Dan Humphrey to Joe Goldberg - explore the journey of one of television's
            most captivating actors.
          </p>
        </div>

        <div ref={timelineRef} className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-1 bg-burgundy rounded-full"></div>

          <div className="space-y-12">
            {timelineData.map((item, index) => (
              <div key={index} className="timeline-item relative flex items-center">
                {/* Timeline dot */}
                <div className="absolute left-6 w-5 h-5 bg-burgundy rounded-full border-4 border-cream shadow-lg"></div>

                {/* Content card */}
                <div className="ml-20 bg-white p-8 rounded-3xl shadow-xl cartoon-border hover:shadow-2xl transition-shadow duration-300">
                  <div className="flex items-start space-x-6">
                    <div className={`timeline-icon p-4 rounded-2xl bg-cream ${item.color}`}>
                      <item.icon className="h-8 w-8" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-4 mb-3">
                        <span className="text-3xl font-bold text-burgundy comic-font">{item.year}</span>
                        <h3 className="text-2xl font-bold text-charcoal comic-font">{item.title}</h3>
                      </div>
                      <p className="text-charcoal/70 text-lg comic-font">{item.description}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
