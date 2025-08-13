"use client"

import { useState, useEffect } from "react"
import { gsap } from "gsap"
import { Menu, X, Coffee, Eye } from "lucide-react"

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [darkMode, setDarkMode] = useState(false)

  useEffect(() => {
    gsap.fromTo(
      ".nav-container",
      { y: -100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, delay: 0.5, ease: "bounce.out" },
    )
  }, [])

  const toggleMenu = () => {
    setIsOpen(!isOpen)
    if (!isOpen) {
      gsap.fromTo(".mobile-menu", { x: "100%", opacity: 0 }, { x: "0%", opacity: 1, duration: 0.5, ease: "power3.out" })
    }
  }

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
    document.documentElement.classList.toggle("dark")
  }

  const navItems = [
    { name: "Home", href: "#hero" },
    { name: "About", href: "#about" },
    { name: "Films", href: "#filmography" },
    { name: "YOU", href: "#you-series" },
    { name: "Quotes", href: "#quotes" },
    { name: "Gallery", href: "#gallery" },
    { name: "Contact", href: "#contact" },
  ]

  return (
    <nav className="nav-container fixed top-0 w-full z-50 bg-burgundy/90 backdrop-blur-md border-b-4 border-charcoal">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <Coffee className="h-8 w-8 text-teal animate-bounce" />
            <span className="text-2xl font-bold text-cream comic-font">Penn's World</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-cream hover:text-teal transition-colors duration-300 font-semibold comic-font hover:scale-110 transform"
              >
                {item.name}
              </a>
            ))}

            {/* Dark/Light Mode Toggle */}
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-full bg-teal text-charcoal hover:bg-gold transition-colors duration-300"
            >
              <Eye className="h-5 w-5" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={toggleMenu} className="text-cream hover:text-teal transition-colors duration-300">
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="mobile-menu md:hidden bg-burgundy border-t-2 border-charcoal">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="block px-3 py-2 text-cream hover:text-teal transition-colors duration-300 font-semibold comic-font"
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  )
}
