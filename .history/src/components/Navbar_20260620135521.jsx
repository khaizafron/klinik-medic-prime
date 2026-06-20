import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Menu, X, ChevronDown, Calendar, MessageSquare } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { getWaLink } from '../utils/whatsapp'

const services = [
  { label: 'General & Chronic Treatment', slug: 'rawatan-umum' },
  { label: 'Occupational Health & Screenings', slug: 'saringan-pekerjaan' },
  { label: 'Diagnostics & X-Ray / ECG', slug: 'diagnostik' },
  { label: 'Vaccination & Prevention', slug: 'vaksinasi' },
  { label: 'Family, Maternal & Child Health', slug: 'kesihatan-keluarga' },
  { label: 'Special Procedures & Examinations', slug: 'prosedur-khas' },
]

const links = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Location', to: '/location' },
  { label: 'Contact', to: '/contact' },
]

export default function Navbar({ isModalOpen = false }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)

  useEffect(() => {
    if (isModalOpen) {
      setMenuOpen(false)
      setDropdownOpen(false)
    }
  }, [isModalOpen])

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollHome = () => {
    setTimeout(() => {
      document.getElementById('home')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 50)
  }

  const handleBooking = (e) => {
    e.preventDefault()
    const url = getWaLink("Hello Klinik Medic Prime Seksyen 15, I would like to book a consultation appointment slot.")
    window.open(url, '_blank')
  }

  return (
    <nav className={`${isModalOpen ? 'hidden' : ''} fixed top-0 left-0 right-0 z-50 isolate transition-all duration-500`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`relative flex items-center justify-between px-6 rounded-3xl transition-all duration-500 border ${
            scrolled
              ? 'bg-white/80 backdrop-blur-xl border-neutral-200 shadow-xl shadow-neutral-900/5 h-16 mt-2'
              : 'bg-transparent border-transparent h-20 mt-4'
          }`}
        >
          {/* LOGO */}
          <Link to="/" onClick={scrollHome} className="flex items-center gap-3 group select-none">
            {/* Inline Premium SVG Monogram Logo */}
            <svg
              className="w-10 h-10 transition-transform duration-300 group-hover:scale-105"
              viewBox="0 0 100 100"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect width="100" height="100" rx="24" fill="url(#logo-grad)" />
              <path
                d="M50 18L76 28V58C76 71.5 65 81.5 50 85C35 81.5 24 71.5 24 58V28L50 18Z"
                stroke="white"
                strokeWidth="4"
                strokeLinejoin="round"
              />
              <path
                d="M50 25L70 33V55C70 65 61.5 74 50 77.5C38.5 74 30 65 30 55V33L50 25Z"
                fill="rgba(255,255,255,0.15)"
              />
              <path
                d="M38 58V42H44L50 51L56 42H62V58H56V48L50 57L44 48V58H38Z"
                fill="white"
              />
              <defs>
                <linearGradient id="logo-grad" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#0F4C81" />
                  <stop offset="100%" stopColor="#00A6A6" />
                </linearGradient>
              </defs>
            </svg>

            <div className="flex flex-col">
              <span
                className={`font-bold text-base tracking-tight leading-none transition-colors duration-500 ${
                  scrolled ? 'text-primary-900' : 'text-white'
                }`}
              >
                MEDIC PRIME
              </span>
              <span
                className={`text-[9px] uppercase tracking-[0.25em] font-medium mt-1 transition-colors duration-500 ${
                  scrolled ? 'text-secondary-600' : 'text-secondary-100'
                }`}
              >
                SEKSYEN 15 SHAH ALAM
              </span>
            </div>
          </Link>

          {/* DESKTOP NAV */}
          <div className="hidden lg:flex items-center gap-1">
            {links.map((link) => (
              <Link
                key={link.label}
                to={link.to}
                onClick={link.to === '/' ? scrollHome : undefined}
                className={`px-4 py-2 text-sm font-medium transition-colors relative group ${
                  scrolled
                    ? 'text-neutral-600 hover:text-primary-600'
                    : 'text-white/80 hover:text-white'
                }`}
              >
                {link.label}
                <span
                  className={`absolute bottom-1 left-4 right-4 h-0.5 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left ${
                    scrolled ? 'bg-primary-500' : 'bg-secondary-400'
                  }`}
                />
              </Link>
            ))}

            {/* DROPDOWN */}
            <div
              className="relative"
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <button
                className={`flex items-center gap-1 px-4 py-2 text-sm font-medium transition-colors cursor-pointer ${
                  scrolled
                    ? 'text-neutral-600 hover:text-primary-600'
                    : 'text-white/80 hover:text-white'
                }`}
              >
                Services
                <ChevronDown
                  size={14}
                  className={`transition-transform duration-300 ${
                    dropdownOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {dropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute top-full right-0 mt-2 w-[480px] p-3 bg-white border border-neutral-200 rounded-2xl shadow-xl shadow-neutral-900/10"
                  >
                    <div className="grid grid-cols-2 gap-1.5">
                      {services.map((s) => (
                        <Link
                          key={s.label}
                          to={`/services/${s.slug}`}
                          className="block px-4 py-3 text-xs text-neutral-600 hover:text-primary-700 hover:bg-neutral-50 rounded-xl transition"
                        >
                          {s.label}
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* CTA */}
          <div className="flex items-center gap-4">
            <button
              onClick={handleBooking}
              className={`hidden md:flex items-center gap-2 text-xs font-bold px-6 py-2.5 rounded-full transition-all duration-300 shadow-sm ${
                scrolled
                  ? 'bg-primary-500 text-white hover:bg-primary-600 hover:shadow-md'
                  : 'bg-white text-primary-900 hover:bg-neutral-50 hover:shadow-md'
              }`}
            >
              <Calendar size={14} />
              WHATSAPP APPOINTMENT
            </button>

            {/* MOBILE */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className={`lg:hidden w-10 h-10 flex items-center justify-center rounded-full border transition ${
                scrolled
                  ? 'bg-neutral-100 border-neutral-200 text-primary-900'
                  : 'bg-white/10 border-white/20 text-white'
              }`}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden mt-2 mx-4 overflow-hidden"
          >
            <div className="bg-white border border-neutral-200 rounded-3xl p-6 shadow-xl">
              {/* Navigation Links */}
              <div className="space-y-1 mb-6">
                {links.map((link) => (
                  <Link
                    key={link.label}
                    to={link.to}
                    onClick={() => {
                      setMenuOpen(false)
                      if (link.to === '/') scrollHome()
                    }}
                    className="block px-4 py-3.5 text-base font-medium text-neutral-700 hover:text-primary-700 hover:bg-neutral-50 rounded-2xl transition"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>

              {/* Services Section */}
              <div className="border-t border-neutral-100 pt-6">
                <span className="block px-4 mb-3 text-xs font-semibold text-neutral-400 uppercase tracking-wider">Our Services</span>
                <div className="grid grid-cols-2 gap-2 mb-6">
                  {services.map((s) => (
                    <Link
                      key={s.label}
                      to={`/services/${s.slug}`}
                      onClick={() => setMenuOpen(false)}
                      className="block px-4 py-2.5 text-xs font-medium text-neutral-600 hover:text-primary-700 hover:bg-neutral-50 rounded-xl transition"
                    >
                      {s.label}
                    </Link>
                  ))}
                </div>
              </div>

              {/* CTA Button */}
              <div className="mt-6 pt-6 border-t border-neutral-100">
                <button
                  onClick={(e) => {
                    handleBooking(e)
                    setMenuOpen(false)
                  }}
                  className="w-full flex items-center justify-center gap-3 bg-gradient-to-r from-primary-500 to-secondary-500 hover:from-primary-600 hover:to-secondary-600 text-white font-semibold py-4 px-6 rounded-2xl transition shadow-lg"
                >
                  <Calendar size={18} />
                  WhatsApp Appointment
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
