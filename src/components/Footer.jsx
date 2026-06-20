import React from 'react'
import { Link } from 'react-router-dom'
import { MapPin, Phone, MessageCircle, Mail, Printer, Clock } from 'lucide-react'
import { getWaLink } from '../utils/whatsapp'

const QUICK_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Contact Us', href: '/contact' },
]

const LEGAL_LINKS = [
  { label: 'Privacy Policy', to: '/privacy-policy' },
  { label: 'Terms & Conditions', to: '/terms-and-conditions' },
  { label: 'PDPA Notice', to: '/pdpa-notice' },
]

export default function Footer() {
  const currentYear = new Date().getFullYear()
  const waUrl = getWaLink('Hello Klinik Medic Prime Seksyen 15, I would like to make an inquiry.')

  return (
    <footer
      className="relative bg-gradient-to-b from-primary-500/5 via-white to-white pt-20 md:pt-24 pb-12 overflow-hidden border-t border-primary-100"
      style={{
        contentVisibility: 'auto',
        containIntrinsicSize: '1px 900px',
      }}
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="hidden md:block absolute top-0 right-0 w-[500px] h-[500px] bg-secondary-100/35 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/4" />
        <div className="hidden md:block absolute bottom-0 left-0 w-[400px] h-[400px] bg-primary-100/20 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/4" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Top bar with SVG Logo */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8 mb-16 pb-12 border-b border-neutral-100">
          <div className="flex items-center gap-4 group">
            {/* Inline Premium SVG Monogram Logo */}
            <svg
              className="w-14 h-14"
              viewBox="0 0 100 100"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect width="100" height="100" rx="24" fill="url(#footer-logo-grad)" />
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
                <linearGradient id="footer-logo-grad" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#0F4C81" />
                  <stop offset="100%" stopColor="#00A6A6" />
                </linearGradient>
              </defs>
            </svg>

            <div>
              <h2 className="font-extrabold text-2xl text-primary-900 tracking-tight">KLINIK MEDIC PRIME</h2>
              <p className="text-[10px] uppercase font-bold tracking-[0.25em] text-secondary-500">Seksyen 15 Shah Alam</p>
              <p className="text-xs text-neutral-500 mt-1">Trusted Corporate & Family Primary Healthcare Provider</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-2xl bg-white border border-neutral-200 flex items-center justify-center hover:bg-neutral-50 shadow-sm transition"
              title="Contact on WhatsApp"
            >
              <img
                src="/whatsapp.png"
                alt="WhatsApp"
                loading="lazy"
                className="w-7 h-7 object-contain"
              />
            </a>
          </div>
        </div>

        {/* Mid grid content */}
        <div className="grid lg:grid-cols-12 gap-12 mb-16">
          <div className="lg:col-span-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-primary-700 mb-6">
              Vision & Mission
            </h3>
            <div className="space-y-4">
              <div>
                <p className="text-[10px] font-bold text-secondary-600 uppercase tracking-wide">
                  Our Vision
                </p>
                <p className="text-neutral-600 text-sm italic mt-1 leading-relaxed">
                  "To be the leading primary care and premier occupational health provider, becoming the top choice for families, industries, and corporate partners in Selangor."
                </p>
              </div>
              <div>
                <p className="text-[10px] font-bold text-secondary-600 uppercase tracking-wide">
                  Our Mission
                </p>
                <p className="text-neutral-600 text-sm italic mt-1 leading-relaxed">
                  "To provide high-quality medical examinations, chronic illness treatment, and certified occupational healthcare (FOMEMA, X-Ray, ECG) that are safe, swift, and accredited."
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-primary-700 mb-6">
              Main Location
            </h3>
            <div className="p-6 rounded-3xl bg-neutral-50/50 border border-neutral-100 shadow-sm">
              <div className="flex gap-3 mb-4">
                <MapPin size={18} className="text-secondary-500 shrink-0" />
                <span className="font-bold text-sm text-primary-950">Dataran Otomobil, Shah Alam</span>
              </div>
              <p className="text-neutral-600 text-sm mb-4 leading-relaxed">
                60G, Jalan Pahat, G15/G, Persiaran Selangor, Seksyen 15, 40200 Shah Alam, Selangor, Malaysia
              </p>
              <div className="space-y-2 mt-4 pt-4 border-t border-neutral-200/60">
                <a href="tel:03-55456060" className="text-primary-900 text-xs font-semibold flex items-center gap-2 hover:text-secondary-600 transition">
                  <Phone size={14} className="text-primary-500" />
                  Office Phone: 03-5545 6060
                </a>
                <a href={waUrl} target="_blank" rel="noopener noreferrer" className="text-primary-900 text-xs font-semibold flex items-center gap-2 hover:text-secondary-600 transition">
                  <MessageCircle size={14} className="text-emerald-500" />
                  WhatsApp: 016-2494 122 (Daily)
                </a>
                <span className="text-neutral-500 text-xs flex items-center gap-2">
                  <Printer size={14} className="text-primary-500" />
                  Fax: +60 11-6950 4332
                </span>
                <a href="mailto:medicprimesek15@yahoo.com" className="text-primary-900 text-xs font-semibold flex items-center gap-2 hover:text-secondary-600 transition">
                  <Mail size={14} className="text-primary-500" />
                  Email: medicprimesek15@yahoo.com
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3 flex flex-col">
            <h3 className="text-xs font-bold uppercase tracking-wider text-primary-700 mb-6">
              Clinic Hours
            </h3>
            <div className="p-6 rounded-3xl bg-neutral-50/50 border border-neutral-100 shadow-sm space-y-3">
              <div className="flex items-center gap-2 text-primary-900 font-bold text-xs pb-2 border-b border-neutral-200">
                <Clock size={14} />
                <span>Consultation Hours</span>
              </div>
              <div className="space-y-2">
                <div className="text-xs text-neutral-600 flex justify-between">
                  <span>Monday - Friday</span>
                  <span className="font-semibold text-neutral-900">9:00 AM - 9:00 PM</span>
                </div>
                <div className="text-xs text-neutral-600 flex justify-between text-red-500 font-medium">
                  <span>Saturday</span>
                  <span className="font-semibold">Closed</span>
                </div>
                <div className="text-xs text-neutral-600 flex justify-between">
                  <span>Sunday</span>
                  <span className="font-semibold text-neutral-900">9:00 AM - 9:00 PM</span>
                </div>
              </div>
              <div className="text-[10px] text-neutral-400 italic pt-2 leading-tight">
                * Closed on Saturdays. Patient registration ends 15 minutes before closing hour.
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar links & credits */}
        <div className="pt-10 border-t border-neutral-100 flex flex-col gap-6">
          <nav
            aria-label="Legal links"
            className="flex flex-wrap items-center justify-center gap-4 text-xs font-semibold text-neutral-500"
          >
            {LEGAL_LINKS.map((link, index) => (
              <React.Fragment key={link.to}>
                <Link to={link.to} className="hover:text-primary-600 transition">
                  {link.label}
                </Link>
                {index < LEGAL_LINKS.length - 1 && <span className="text-neutral-200">|</span>}
              </React.Fragment>
            ))}
          </nav>

          <div className="flex flex-col md:flex-row md:justify-between items-center gap-6">
            <div className="flex flex-wrap gap-6 justify-center md:justify-start">
              {QUICK_LINKS.map((l, i) => (
                <a key={i} href={l.href} className="text-xs font-semibold text-neutral-400 hover:text-primary-500 transition">
                  {l.label}
                </a>
              ))}
            </div>

            <p className="text-neutral-400 text-xs">
              © {currentYear} Klinik Medic Prime Seksyen 15 Shah Alam. All Rights Reserved.
            </p>

            <a
              href="https://www.luxera.world"
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-400 text-xs font-semibold hover:opacity-80 transition"
            >
              Powered by{' '}
              <span className="font-bold bg-gradient-to-r from-primary-600 to-secondary-500 bg-clip-text text-transparent">
                Luxera Cognitive Resources
              </span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
