import React, { useEffect, useRef, useState } from 'react'
import { MessageCircle, Calendar, ChevronDown, Heart, Shield, Clock, HeartPulse, Building2 } from 'lucide-react'
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion'
import { getWaLink } from "../utils/whatsapp"

export default function Hero() {
  const sectionRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"]
  })

  const waBookingUrl = getWaLink("Hello Klinik Medic Prime Seksyen 15 Shah Alam, I would like to book a medical screening / consultation slot.");
  const waContactUrl = getWaLink("Hello Klinik Medic Prime Seksyen 15, I would like to make an inquiry regarding corporate health / FOMEMA / screening.");

  // Content visibility transforms
  const welcomeOpacity = useTransform(scrollYProgress, [0, 0.02, 0.07, 0.11], [0, 1, 1, 0])
  const welcomeY = useTransform(scrollYProgress, [0, 0.02, 0.07, 0.11], [35, 0, 0, -20])

  const excellenceOpacity = useTransform(scrollYProgress, [0.09, 0.15, 0.20, 0.24], [0, 1, 1, 0])
  const excellenceY = useTransform(scrollYProgress, [0.09, 0.15, 0.20, 0.24], [35, 0, 0, -20])

  const mainContentOpacity = useTransform(scrollYProgress, [0.22, 0.30, 0.42], [0, 1, 1])
  const mainContentY = useTransform(scrollYProgress, [0.22, 0.35, 0.48], [45, 10, 0])
  const mainContentScale = useTransform(scrollYProgress, [0.22, 1], [0.97, 1])

  return (
    <section id="home" ref={sectionRef} className="relative h-[1200vh] bg-neutral-950">
      <div className="sticky top-0 h-[100dvh] w-full flex items-center justify-center overflow-hidden">
        {/* Background Video */}
        <video
          src="/hero-bg.MOV"
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        />

        {/* Transparent Grey Overlay for legibility */}
        <div className="absolute inset-0 bg-neutral-900/65 backdrop-blur-[1px] pointer-events-none" />

        {/* Ambient Gradient Overlay for contrast */}
        <div className="absolute inset-0 bg-gradient-to-b from-neutral-950/40 via-transparent to-neutral-950/80 pointer-events-none" />

        {/* Scene 1: Welcome title */}
        <motion.div 
          style={{ opacity: welcomeOpacity, y: welcomeY }}
          className="absolute inset-0 flex flex-col items-center justify-center text-center px-6"
        >
          <span className="text-secondary-400 uppercase tracking-[0.3em] text-xs mb-4 font-bold">Welcome To</span>
          <h1 className="text-4xl md:text-7xl font-extrabold text-white tracking-tight leading-none">
            Klinik Medic Prime
          </h1>
          <p className="text-neutral-300 text-sm md:text-base tracking-[0.2em] uppercase font-semibold mt-3">
            Seksyen 15 Shah Alam
          </p>
        </motion.div>

        {/* Scene 2: Excellence parameters */}
        <motion.div 
          style={{ opacity: excellenceOpacity, y: excellenceY }}
          className="absolute inset-0 flex flex-col items-center justify-center text-center px-6"
        >
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-8 mb-6">
            <div className="flex items-center gap-2 text-white bg-primary-500/20 backdrop-blur-md px-4 py-2 rounded-xl border border-white/10 text-xs sm:text-sm font-semibold tracking-wide">
              <Shield className="w-4 h-4 text-emerald-400" />
              <span>Certified Primary Care</span>
            </div>

            <div className="flex items-center gap-2 text-white bg-primary-500/20 backdrop-blur-md px-4 py-2 rounded-xl border border-white/10 text-xs sm:text-sm font-semibold tracking-wide">
              <Building2 className="w-4 h-4 text-secondary-300" />
              <span>Corporate Health Partner</span>
            </div>

            <div className="flex items-center gap-2 text-white bg-primary-500/20 backdrop-blur-md px-4 py-2 rounded-xl border border-white/10 text-xs sm:text-sm font-semibold tracking-wide">
              <HeartPulse className="w-4 h-4 text-rose-400" />
              <span>Occupational Medicine</span>
            </div>
          </div>
          <h2 className="text-3xl md:text-6xl font-black text-white tracking-tight leading-tight">
            Exceptional & <span className="text-gradient">Comprehensive Healthcare</span>
          </h2>
          <p className="text-neutral-300 text-sm md:text-lg mt-3 max-w-xl mx-auto">
            Premium medical standards tailored specifically for corporate workforces, businesses, and families.
          </p>
        </motion.div>

        {/* Scene 3: Main CTA Page */}
        <motion.div 
          style={{ opacity: mainContentOpacity, y: mainContentY, scale: mainContentScale }}
          className="relative z-10 max-w-5xl mx-auto px-6 text-center translate-y-32 md:translate-y-56"
        >
          {/* Custom Medical Shield Vector Emblem */}
          <div className="flex justify-center mb-8 md:mb-12">
            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="relative p-6 rounded-full bg-white/5 backdrop-blur-2xl border border-white/10 shadow-2xl"
            >
              <svg
                className="w-16 h-16 md:w-20 md:h-20"
                viewBox="0 0 100 100"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <rect width="100" height="100" rx="24" fill="url(#hero-logo-grad)" />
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
                  <linearGradient id="hero-logo-grad" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#0F4C81" />
                    <stop offset="100%" stopColor="#00A6A6" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute -inset-1 bg-white/5 rounded-full blur-xl -z-10" />
            </motion.div>
          </div>

          <h2 className="text-3xl md:text-6xl font-extrabold text-white tracking-tight leading-tight max-w-4xl mx-auto">
            Comprehensive Healthcare For Individuals, Families & Businesses
          </h2>

          <p className="text-neutral-300 text-sm md:text-xl max-w-3xl mx-auto mt-4 md:mt-8 mb-8 md:mb-12 tracking-wide leading-relaxed">
            Providing trusted primary healthcare, occupational health services, medical screenings, diagnostics and preventive healthcare in Shah Alam.
          </p>

          <div className="mt-6 md:mt-8 flex flex-col sm:flex-row justify-center items-center gap-4 md:gap-6">
            <motion.a 
              href={waBookingUrl} 
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.04, y: -4 }}
              whileTap={{ scale: 0.96 }}
              className="w-full sm:w-auto px-8 py-4 rounded-2xl font-bold flex items-center justify-center gap-3 overflow-hidden
                bg-white hover:bg-neutral-50 text-primary-950 shadow-lg transition-all duration-300"
            >
              <Calendar size={18} className="text-primary-500" />
              <span>Book Consultation</span>
            </motion.a>

            <motion.a 
              href={waContactUrl} 
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.04, y: -4 }}
              whileTap={{ scale: 0.96 }}
              className="w-full sm:w-auto px-8 py-4 rounded-2xl font-bold flex items-center justify-center gap-3 overflow-hidden
                bg-secondary-500 text-white shadow-lg shadow-secondary-500/20 hover:bg-secondary-600 transition-all duration-300"
            >
              <MessageCircle size={18} />
              <span>WhatsApp Us</span>
            </motion.a>
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          style={{ opacity: useTransform(scrollYProgress, [0, 0.05], [1, 0]) }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 select-none"
        >
          <span className="text-[10px] text-white/60 uppercase tracking-[0.4em] font-medium font-mono">Scroll Down</span>
          <motion.div 
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <ChevronDown className="text-secondary-400 w-5 h-5 animate-pulse" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
