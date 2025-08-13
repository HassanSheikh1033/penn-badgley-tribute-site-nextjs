"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Heart, Star, Eye } from "lucide-react"
import Image from "next/image"
import p1 from '../assets/p1.webp'
import p2 from '../assets/ps2.jpg'
import ps1 from '../assets/ps1.jpeg'
import rp2 from '../assets/rp2.jpg'
import ps5 from '../assets/ps5.jpeg'
import hy from '../assets/hy.webp'
import aus from '../assets/austhetic.jpg'
import onep from '../assets/youall.jpg'

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

export default function FanGallery() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const galleryRef = useRef<HTMLDivElement>(null)

  const fanArt = [
    {
      title: "Joe in the cage",
      artist: "ArtistFan1",
      likes: 234,
      image: ps1,
    },
    {
      title: "YOU Season 1 to 5",
      artist: "CreativeFan",
      likes: 189,
      image: onep,
    },
    {
      title: "Love Quinn & Joe",
      artist: "ShipperArt",
      likes: 298,
      image: p2,
    },
    {
      title: "Minimalist Joe",
      artist: "MinimalArt",
      likes: 167,
      image: rp2,
    },
    {
      title: "YOU Typography",
      artist: "TypeFan",
      likes: 203,
      image: hy,
    },
    {
      title: "Penn Portrait",
      artist: "PortraitPro",
      likes: 245,
      image: p1,
    },
    {
      title: "You Aesthetic",
      artist: "AestheticFan",
      likes: 178,
      image: aus,
    },
    {
      title: "Season 5 Portrait",
      artist: "lastSeasonFan",
      likes: 134,
      image: ps5,
    },
  ]

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title animation
      gsap.fromTo(
        ".gallery-title",
        { scale: 0, rotation: 10 },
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

      // Masonry grid animation
      gsap.fromTo(
        ".gallery-item",
        { y: 100, opacity: 0, scale: 0.8 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: galleryRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        },
      )

      // Hover animations
      document.querySelectorAll(".gallery-item").forEach((item) => {
        item.addEventListener("mouseenter", () => {
          gsap.to(item, { scale: 1.05, duration: 0.3, ease: "power2.out" })
          gsap.to(item.querySelector(".overlay"), { opacity: 1, duration: 0.3 })
        })

        item.addEventListener("mouseleave", () => {
          gsap.to(item, { scale: 1, duration: 0.3, ease: "power2.out" })
          gsap.to(item.querySelector(".overlay"), { opacity: 0, duration: 0.3 })
        })
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="gallery" ref={sectionRef} className="py-20 bg-cream relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-40 h-40 bg-burgundy rounded-full"></div>
        <div className="absolute bottom-10 right-10 w-32 h-32 bg-teal rounded-full"></div>
        <div className="absolute top-1/2 left-1/3 w-24 h-24 bg-gold rounded-full"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="gallery-title text-5xl lg:text-7xl font-bold text-charcoal comic-font mb-6">Fan Gallery</h2>
          <p className="text-xl text-charcoal/70 max-w-3xl mx-auto comic-font">
            Amazing artwork created by Penn Badgley fans from around the world
          </p>
        </div>

        {/* Masonry Grid */}
        <div ref={galleryRef} className="columns-1 md:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6">
          {fanArt.map((art, index) => (
            <div key={index} className="gallery-item break-inside-avoid relative group cursor-pointer">
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden cartoon-border">
                <div className="relative">
                  <Image
                    src={art.image || "/placeholder.svg"}
                    alt={art.title}
                    width={300}
                    height={300}
                    className="w-full h-auto"
                  />

                  {/* Overlay */}
                  <div className="overlay absolute inset-0 bg-black/50 opacity-0 transition-opacity duration-300 flex items-center justify-center">
                    <div className="text-center text-white">
                      <Eye className="h-8 w-8 mx-auto mb-2" />
                      <p className="font-semibold comic-font">View Full Size</p>
                    </div>
                  </div>
                </div>

                {/* Art Info */}
                <div className="p-4">
                  <h3 className="font-bold text-charcoal comic-font mb-2">{art.title}</h3>
                  <div className="flex items-center justify-between">
                    <p className="text-charcoal/70 comic-font text-sm">by {art.artist}</p>
                    <div className="flex items-center space-x-1 text-burgundy">
                      <Heart className="h-4 w-4 fill-current" />
                      <span className="text-sm font-semibold">{art.likes}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <div className="bg-white rounded-3xl p-8 shadow-xl cartoon-border max-w-2xl mx-auto">
            <div className="flex items-center justify-center space-x-4 mb-6">
              <Star className="h-8 w-8 text-gold" />
              <h3 className="text-3xl font-bold text-charcoal comic-font">Submit Your Art</h3>
              <Star className="h-8 w-8 text-gold" />
            </div>
            <p className="text-charcoal/70 comic-font mb-6">
              Created amazing Penn Badgley or YOU fan art? We'd love to feature it in our gallery!
            </p>
            <button className="bg-burgundy hover:bg-charcoal text-cream px-8 py-3 rounded-full font-bold comic-font transition-colors duration-300 shadow-lg hover:shadow-xl transform hover:scale-105">
              Submit Artwork
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
