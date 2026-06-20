import React, { useRef, useState, useEffect } from 'react'
import { CheckCircle2, Building2, ShieldCheck, Milestone } from 'lucide-react'

// Supported organizations for PMCare Open Panel
const pmcareSponsors = [
  { name: 'Alam Flora', desc: 'Group Employee Treatment Services', logoLetter: 'A' },
  { name: 'Malaysia Airports (MAHB)', desc: 'Official Airport Group Panel', logoLetter: 'M' },
  { name: 'Northport Malaysia', desc: 'Key Seaport Employee Health Partner', logoLetter: 'N' },
]

// General Panels list
const panels = [
  { name: 'PMCare (Official Panel)', img: 'pc.png' },
  { name: 'Health Connect / Mediexpress', img: 'hc.PNG' },
  { name: 'Micare', img: 'mc.png' },
  { name: 'AIA', img: 'aia.png' },
  { name: 'IA International', img: 'ia.PNG' },
  { name: 'IHP', img: 'IHP.png' },
  { name: 'E-MAS', img: 'em.png' },
  { name: 'Allianz', img: 'a.png' },
  { name: 'Compumed', img: 'c.PNG' },
  { name: 'Mednefit', img: 'm.png' },
  { name: 'ASP Medical', img: 'asp.png' },
  { name: 'Medilink Global', img: 'mg.png' },
  { name: 'Red Alert', img: 'ra.png' },
  { name: 'Selcare', img: 'sc.png' },
  { name: 'WeCare', img: 'wc.PNG' },
  { name: 'GFlex', img: 'gf.png' },
  { name: 'Health Metrics', img: 'hm.png' },
  { name: 'Medkad', img: 'mk.png' },
  { name: 'Peka B40', img: 'pb40.png' },
  { name: 'Peduli Sihat (ILTIZAM)', img: 'ps.png' },
  { name: 'Angsana Health', img: 'ah.png' },
  { name: 'KPSB Care', img: 'kpsb.png' },
  { name: 'Mudah Med', img: 'mudahmed.png' },
]

export default function Panel() {
  const [inView, setInView] = useState(false)
  const containerRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setInView(true)
    }, { threshold: 0.1 })
    if (containerRef.current) observer.observe(containerRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={containerRef} id="panels" className="py-24 bg-white overflow-hidden border-b border-neutral-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* SECTION HEADER */}
        <div className={`text-center mb-16 transition-all duration-1000 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary-50 border border-secondary-200 mb-4">
            <ShieldCheck className="w-4 h-4 text-secondary-600" />
            <span className="text-secondary-700 font-bold text-[10px] tracking-widest uppercase">Panel Network Credits</span>
          </div>
          
          <h2 className="text-3xl md:text-5xl font-extrabold text-primary-950 tracking-tight leading-tight">
            Accredited Panel Clinics <span className="text-gradient">& Registered Insurances</span>
          </h2>
          <p className="text-neutral-500 text-sm md:text-base max-w-2xl mx-auto mt-3">
            Klinik Medic Prime is recognized under major medical care networks, providing hassle-free cashless treatments for your convenience.
          </p>
        </div>

        {/* 🔥 DEDICATED PMCARE PANEL FEATURE SECTION */}
        <div className={`mb-20 transition-all duration-1000 delay-150 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="bg-gradient-to-br from-primary-900 to-primary-800 rounded-3xl p-6 md:p-10 text-white shadow-xl relative overflow-hidden">
            {/* Decors */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-secondary-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-12 w-60 h-60 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />

            <div className="grid lg:grid-cols-12 gap-8 items-center relative z-10">
              <div className="lg:col-span-12 lg:col-span-5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 mb-4">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-emerald-300 font-bold text-[9px] tracking-widest uppercase">Official Group Support</span>
                </div>
                
                <h3 className="text-2xl md:text-3xl font-extrabold tracking-tight mb-4 text-white">
                  Authorized PMCare Panel Clinic
                </h3>
                
                <p className="text-neutral-300 text-sm md:text-base leading-relaxed mb-6">
                  Medic Prime is an official panel clinic partner under the **PMCare Open Panel** network. We fully support primary healthcare management for corporate workforces and key government agencies in Malaysia.
                </p>

                <div className="space-y-3.5">
                  <div className="flex gap-2 text-xs md:text-sm font-semibold text-neutral-200">
                    <CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" />
                    <span>Cashless consultations using PMCare ID / Card</span>
                  </div>
                  <div className="flex gap-2 text-xs md:text-sm font-semibold text-neutral-200">
                    <CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" />
                    <span>Integrated medical reporting & quality screenings</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-1 hidden lg:block" />

              {/* High-profile client list card */}
              <div className="lg:col-span-6 grid gap-4">
                <span className="text-xs uppercase tracking-widest text-[#00A6A6] font-bold">Major Corporate Clients Monitored:</span>
                {pmcareSponsors.map((sponsor) => (
                  <div 
                    key={sponsor.name}
                    className="flex gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition duration-300"
                  >
                    <div className="w-10 h-10 bg-[#00A6A6] rounded-xl flex items-center justify-center font-bold text-white shrink-0 text-sm">
                      {sponsor.logoLetter}
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-white">{sponsor.name}</h4>
                      <p className="text-xs text-neutral-400 mt-0.5">{sponsor.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* GENERAL INSURANCES & TPAS GRID */}
        <div className={`transition-all duration-1000 delay-300 ${inView ? 'opacity-100' : 'opacity-0'}`}>
          <div className="flex justify-between items-center mb-6 border-b border-neutral-100 pb-3">
            <span className="text-xs font-bold text-primary-900 uppercase tracking-widest flex items-center gap-2">
              <Milestone className="w-4 h-4 text-secondary-500" />
              TPA Companies & Secondary Insurances
            </span>
            <span className="text-xs text-neutral-400 font-medium">Cashless Medical Facilities</span>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {panels.map(p => (
              <div
                key={p.name}
                className="group bg-neutral-50/50 hover:bg-white rounded-2xl p-4 flex flex-col items-center justify-center gap-2 border border-neutral-200/50 hover:border-primary-550 transition-all duration-300 shadow-sm"
                title={p.name}
              >
                {/* Fallback stylized visual badge is safe since real logo files may be missing or unreadable */}
                <div className="w-full text-center py-2">
                  <p className="text-xs font-extrabold text-primary-900 group-hover:text-secondary-600 transition-colors leading-tight">
                    {p.name}
                  </p>
                </div>
                <span className="text-[9px] uppercase font-bold tracking-widest text-[#00A6A6]" style={{ fontSize: '7.5px' }}>Registered Panel</span>
              </div>
            ))}
          </div>
        </div>

        {/* FOOTER */}
        <div className={`mt-10 text-center transition-all duration-1000 delay-400 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <p className="text-neutral-400 text-xs font-semibold">
            & many other panel companies under the PMCare network. Please contact our registration desk to verify your corporate coverage.
          </p>
        </div>

      </div>
    </section>
  )
}
