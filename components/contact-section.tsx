"use client"

import type React from "react"

import { useEffect, useRef, useState } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Send, Heart, Coffee, Book, MessageCircle } from "lucide-react"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

export default function ContactSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [message, setMessage] = useState("")
  const [name, setName] = useState("")
  const [messages, setMessages] = useState([
    {
      name: "Sarah M.",
      message:
        "Penn, your portrayal of Joe is absolutely incredible! The way you make us sympathize with a character we should hate is pure genius.",
      time: "2 hours ago",
    },
    {
      name: "Mike R.",
      message:
        "Been a fan since Gossip Girl days. YOU really showed your range as an actor. Can't wait to see what's next!",
      time: "5 hours ago",
    },
    {
      name: "Emma L.",
      message: "The bookstore scenes in YOU always give me chills. Your acting is so nuanced and compelling.",
      time: "1 day ago",
    },
  ])

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title animation
      gsap.fromTo(
        ".contact-title",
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

      // Form animation
      gsap.fromTo(
        ".contact-form",
        { x: -100, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".contact-form",
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        },
      )

      // Messages animation
      gsap.fromTo(
        ".message-item",
        { x: 100, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".messages-container",
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        },
      )

      // Floating icons animation
      gsap.to(".floating-icon", {
        y: -20,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: 0.5,
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (name && message) {
      const newMessage = {
        name: name,
        message: message,
        time: "Just now",
      }
      setMessages([newMessage, ...messages])
      setName("")
      setMessage("")

      // Animate new message
      gsap.fromTo(
        ".message-item:first-child",
        { scale: 0, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(1.7)" },
      )
    }
  }

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="py-20 bg-gradient-to-br from-burgundy to-charcoal relative overflow-hidden"
    >
      {/* Background decorations */}
      <div className="absolute inset-0 opacity-10">
        <div className="floating-icon absolute top-20 left-20">
          <Coffee className="h-16 w-16 text-teal" />
        </div>
        <div className="floating-icon absolute top-40 right-20">
          <Book className="h-12 w-12 text-gold" />
        </div>
        <div className="floating-icon absolute bottom-40 left-1/4">
          <Heart className="h-14 w-14 text-cream" />
        </div>
        <div className="floating-icon absolute bottom-20 right-1/3">
          <MessageCircle className="h-10 w-10 text-teal" />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="contact-title text-5xl lg:text-7xl font-bold text-cream comic-font mb-6">Message Board</h2>
          <p className="text-xl text-cream/80 max-w-3xl mx-auto comic-font">
            Leave a message for Penn! Share your thoughts about his work, favorite moments, or just say hello.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="contact-form">
            <div className="bg-cream rounded-3xl p-8 shadow-2xl cartoon-border">
              <div className="flex items-center space-x-3 mb-6">
                <Send className="h-8 w-8 text-burgundy" />
                <h3 className="text-3xl font-bold text-charcoal comic-font">Send a Message</h3>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-charcoal font-semibold comic-font mb-2">Your Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border-2 border-charcoal/20 focus:border-burgundy focus:outline-none transition-colors duration-300 comic-font"
                    placeholder="Enter your name..."
                    required
                  />
                </div>

                <div>
                  <label className="block text-charcoal font-semibold comic-font mb-2">Your Message</label>
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    rows={5}
                    className="w-full px-4 py-3 rounded-xl border-2 border-charcoal/20 focus:border-burgundy focus:outline-none transition-colors duration-300 comic-font resize-none"
                    placeholder="Share your thoughts about Penn's work..."
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-burgundy hover:bg-charcoal text-cream px-8 py-4 rounded-xl font-bold comic-font transition-colors duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center justify-center space-x-2"
                >
                  <Send className="h-5 w-5" />
                  <span>Send Message</span>
                </button>
              </form>
            </div>
          </div>

          {/* Messages Display */}
          <div className="messages-container">
            <div className="bg-cream/10 backdrop-blur-md rounded-3xl p-8 shadow-2xl cartoon-border">
              <div className="flex items-center space-x-3 mb-6">
                <MessageCircle className="h-8 w-8 text-teal" />
                <h3 className="text-3xl font-bold text-cream comic-font">Recent Messages</h3>
              </div>

              <div className="space-y-4 max-h-96 overflow-y-auto">
                {messages.map((msg, index) => (
                  <div key={index} className="message-item bg-cream rounded-2xl p-4 shadow-lg">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-bold text-charcoal comic-font">{msg.name}</h4>
                      <span className="text-charcoal/60 text-sm comic-font">{msg.time}</span>
                    </div>
                    <p className="text-charcoal/80 comic-font leading-relaxed">{msg.message}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-16 text-center">
          <div className="bg-cream/10 backdrop-blur-md rounded-2xl p-6 max-w-2xl mx-auto">
            <p className="text-cream/80 comic-font mb-4">
              This is a fan-made tribute website. Not affiliated with Penn Badgley or Netflix.
            </p>
            <div className="flex items-center justify-center space-x-6">
              <div className="flex items-center space-x-2 text-teal">
                <Heart className="h-5 w-5 fill-current" />
                <span className="comic-font font-semibold">Made with Love by Hassan Farooq</span>
              </div>
              <div className="flex items-center space-x-2 text-gold">
                <Coffee className="h-5 w-5" />
                <span className="comic-font font-semibold">Fueled by Coffee</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
