import React, { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Star, ExternalLink, ShieldCheck } from 'lucide-react'

const GOOGLE_MAPS_LINK = 'https://www.google.com/maps/search/?api=1&query=Klinik+Medic+Prime+Seksyen+15+Shah+Alam'
const ELFSIGHT_WIDGET_ID = 'ec32e5df-51e5-481c-be09-4e4dcb2a910d'
const ELFSIGHT_SCRIPT_ID = 'elfsight-platform-script'
const ELFSIGHT_SCRIPT_SRC = 'https://elfsightcdn.com/platform.js'

let elfsightLoadPromise = null

function ensureElfsightScript() {
  if (typeof window === 'undefined') return Promise.resolve(false)
  if (window.ElfsightPlatform || window.__ELFSIGHT__ || document.getElementById(ELFSIGHT_SCRIPT_ID)) {
    return Promise.resolve(true)
  }

  if (elfsightLoadPromise) return elfsightLoadPromise

  elfsightLoadPromise = new Promise((resolve) => {
    const existing = document.querySelector(`script[src="${ELFSIGHT_SCRIPT_SRC}"]`)

    if (existing) {
      existing.addEventListener('load', () => resolve(true), { once: true })
      existing.addEventListener('error', () => resolve(false), { once: true })
      return
    }

    const script = document.createElement('script')
    script.id = ELFSIGHT_SCRIPT_ID
    script.src = ELFSIGHT_SCRIPT_SRC
    script.async = true
    script.defer = true
    script.onload = () => resolve(true)
    script.onerror = () => resolve(false)
    document.body.appendChild(script)
  }).finally(() => {
    if (typeof window !== 'undefined' && !window.ElfsightPlatform && !window.__ELFSIGHT__) {
      elfsightLoadPromise = null
    }
  })

  return elfsightLoadPromise
}

function hideElfsightBranding(container) {
  if (!container) return

  const elfsightLinks = container.querySelectorAll(
    'a[href*="elfsight.com"], a[title*="Elfsight"], a[href*="google-reviews"]'
  )

  elfsightLinks.forEach((link) => {
    link.style.display = 'none'
    link.style.visibility = 'hidden'
    link.style.opacity = '0'
    link.style.pointerEvents = 'none'
    link.style.height = '0'
    link.style.width = '0'
    link.style.position = 'absolute'
  })
}

const placeholderAvatars = [
  { avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Simon' },
  { avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Lim' },
  { avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ahmad' },
  { avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Theresa' },
]

export default function Testimonials() {
  const widgetRef = useRef(null)
  const sectionRef = useRef(null)
  const [widgetLoaded, setWidgetLoaded] = useState(false)
  const widgetLoadedRef = useRef(false)

  useEffect(() => {
    let cancelled = false
    let observer

    const loadWidget = async () => {
      if (cancelled || widgetLoadedRef.current) return
      const loaded = await ensureElfsightScript()
      if (!cancelled && loaded) {
        widgetLoadedRef.current = true
        setWidgetLoaded(true)
        hideElfsightBranding(widgetRef.current)
      }
    }

    const timeoutId = window.setTimeout(loadWidget, 3000)

    const triggerLoad = () => {
      loadWidget()
      cleanupTriggers()
    }

    const cleanupTriggers = () => {
      window.removeEventListener('pointerdown', triggerLoad)
      window.removeEventListener('touchstart', triggerLoad)
      window.removeEventListener('keydown', triggerLoad)
      window.removeEventListener('scroll', triggerLoad)
      if (observer) observer.disconnect()
    }

    if ('IntersectionObserver' in window && sectionRef.current) {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            triggerLoad()
          }
        },
        { rootMargin: '250px 0px' }
      )

      observer.observe(sectionRef.current)
    } else {
      loadWidget()
    }

    window.addEventListener('pointerdown', triggerLoad, { passive: true })
    window.addEventListener('touchstart', triggerLoad, { passive: true })
    window.addEventListener('keydown', triggerLoad)
    window.addEventListener('scroll', triggerLoad, { passive: true })

    const brandingObserver = new MutationObserver(() => hideElfsightBranding(widgetRef.current))
    if (widgetRef.current) {
      brandingObserver.observe(widgetRef.current, { childList: true, subtree: true })
    }

    return () => {
      cancelled = true
      clearTimeout(timeoutId)
      cleanupTriggers()
      brandingObserver.disconnect()
    }
  }, [])

  return (
    <section id="testimonials" ref={sectionRef} className="py-24 bg-white relative overflow-hidden border-b border-neutral-100">
      
      {/* Abstract Background Decor */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary-50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 opacity-60" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-secondary-50 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 opacity-40" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-primary-50 border border-primary-200 text-primary-900 rounded-lg text-[10px] font-black uppercase tracking-widest mb-6">
              <Star size={12} className="fill-secondary-500 text-secondary-500" />
              <span>4.9 / 5 Rating Google Business</span>
            </div>

            <h2 className="text-3xl md:text-5xl font-extrabold text-primary-950 leading-tight mb-4 tracking-tight">
              Maklum Balas Kepuasan <br />
              <span className="text-gradient">Majikan & Pesakit</span>
            </h2>

            <p className="text-neutral-500 text-sm md:text-base leading-relaxed">
              Komitmen kami dalam memelihara kesejahteraan fizikal pekerja korporat, kelancaran saringan FOMEMA, serta ketepatan semakan kesihatan diiktiraf di Shah Alam.
            </p>
          </motion.div>

          {/* Statistics summary circles */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-4 bg-slate-50 border border-neutral-200 p-4 rounded-2xl h-fit w-fit"
          >
            <div className="flex -space-x-3">
              {placeholderAvatars.map((r, i) => (
                <img 
                  key={i} 
                  src={r.avatar} 
                  alt="avatar" 
                  className="w-10 h-10 rounded-full border-2 border-white bg-slate-100"
                  loading="lazy"
                />
              ))}

              <div className="w-10 h-10 rounded-full border-2 border-white bg-primary-500 flex items-center justify-center text-white text-[10px] font-black font-mono">
                +900
              </div>
            </div>

            <div>
              <p className="font-extrabold text-primary-950 text-sm">939 Google Reviews</p>
              <p className="text-neutral-400 text-xs font-semibold">Purata Purba 4.9 Bintang</p>
            </div>
          </motion.div>
        </div>

        {/* GOOGLE REVIEWS ELFSIGHT EMBED WINDOW */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="rounded-3xl overflow-hidden shadow-sm border border-neutral-200/80 bg-white p-4 min-h-[300px]"
        >
          <div
            ref={widgetRef}
            className={`elfsight-app-${ELFSIGHT_WIDGET_ID}`}
            data-elfsight-app-lazy
            aria-busy={!widgetLoaded}
          />
        </motion.div>

        {/* Google Reviews direct maps redirect link */}
        <div className="mt-12 text-center">
          <a 
            href={GOOGLE_MAPS_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[#00A6A6] hover:text-primary-500 font-extrabold text-xs tracking-wider uppercase transition-colors group"
          >
            <span>Semak Semua Ulasan Rasmi Di Google Business Profile</span>
            <ExternalLink size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </div>

      </div>
    </section>
  )
}
