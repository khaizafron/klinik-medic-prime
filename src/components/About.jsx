import React from 'react'
import { ShieldAlert, Users, Award, Clock, CheckCircle2, Eye, Target, Building2, MapPin } from 'lucide-react'
import { motion } from 'framer-motion'
import FlowingMenu from './ui/FlowingMenu'

const stats = [
  { icon: Users, value: '5,000+', label: 'Patients Served' },
  { icon: Award, value: '15+', label: 'Years Experience' },
  { icon: Building2, value: '1', label: 'Premier Hub' },
  { icon: Clock, value: '6 Days', label: 'Operating Days' },
]

const flowingMenuItems = [
  { link: '#about', text: '5,000+ Corporate & Family Patients', image: 'https://plus.unsplash.com/premium_photo-1675807264533-5e6db71ba3c4?q=80&w=870&auto=format&fit=crop' },
  { link: '#about', text: '15+ Years of Clinical Experience', image: 'https://plus.unsplash.com/premium_photo-1667511010926-549af1b3499d?q=80&w=869&auto=format&fit=crop' },
  { link: '#about', text: 'Certified FOMEMA & X-Ray Screening', image: 'https://images.unsplash.com/photo-1589554882513-691f8f071f72?q=80&w=870&auto=format&fit=crop' },
  { link: '#about', text: 'Official PMCare Panel Clinic', image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=800' }
]

const features = [
  'Certified FOMEMA & Occupational Health Screening Center',
  'Full In-House Diagnostic Equipment (Advanced Digital X-Ray & ECG)',
  'Official Accredited PMCare Panel Clinic & Major TPAs',
  'Wheelchair-Friendly Facilities (Dedicated Ramps & Accessible Restroom)',
  'Dedicated Private Baby Nursing Room',
  'Highly Experienced & Qualified Professional Medical Team'
]

export default function About() {
  return (
    <section id="about" className="relative py-16 md:py-32 bg-white overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-slate-50 -z-10 hidden md:block" />
      <div className="absolute top-1/4 -left-20 w-64 h-64 bg-primary-100/30 rounded-full blur-3xl -z-10 opacity-60" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 md:gap-20 items-center">
          
          {/* Left: Text Content */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary-50 border border-primary-200 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-secondary-500 animate-pulse" />
              <span className="text-primary-700 font-bold text-[10px] tracking-widest uppercase">About Us</span>
            </div>

            <h2 className="text-3xl md:text-5xl font-extrabold text-primary-950 leading-tight mb-6 tracking-tight">
              Corporate & Family Healthcare, <br />
              <span className="text-gradient">The Standard of Premier Care</span>
            </h2>

            <div className="space-y-4 md:space-y-6 text-neutral-600 text-sm md:text-base leading-relaxed mb-8">
              <p>
                <strong>Klinik Medic Prime Seksyen 15 Shah Alam</strong> is a premier private general practice and occupational health hub dedicated to comprehensive primary care, certified workspace screenings, and integrated corporate healthcare support.
              </p>
              <p>
                Operated under the leadership and ownership of <strong>Dato' Dr. Simon Mariasusai</strong>, we are deeply committed to delivering premium quality, transparent, and highly efficient medical services. Equipped with advanced in-house diagnostic facilities, we ensure the safety, productivity, and health of industrial workforces, corporate organizations, and our local families.
              </p>
            </div>

            {/* Vision & Mission */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              <motion.div 
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="p-5 rounded-2xl bg-neutral-50/70 border border-neutral-100"
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 rounded-lg bg-primary-500 flex items-center justify-center text-white shrink-0">
                    <Eye size={18} />
                  </div>
                  <h3 className="font-bold text-primary-950 uppercase tracking-wider text-xs">Vision</h3>
                </div>
                <p className="text-xs text-neutral-500 leading-relaxed">
                  To be the leading primary care and premier occupational health provider, becoming the top choice for families, industries, and corporate partners in Shah Alam and across Selangor.
                </p>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, x: 10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="p-5 rounded-2xl bg-neutral-50/70 border border-neutral-100"
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 rounded-lg bg-secondary-500 flex items-center justify-center text-white shrink-0">
                    <Target size={18} />
                  </div>
                  <h3 className="font-bold text-primary-950 uppercase tracking-wider text-xs">Mission</h3>
                </div>
                <p className="text-xs text-neutral-500 leading-relaxed">
                  To provide thorough medical examinations, premium primary care treatment, and highly professional occupational healthcare (FOMEMA/X-Ray/ECG) ensuring robust and continuous workplace health.
                </p>
              </motion.div>
            </div>
          </motion.div>

          {/* Right: Visual Composition */}
          <div className="relative mt-16 lg:mt-0 px-4 md:px-0">
            {/* Main waiting room image placeholder or realistic general image with clean visual */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="relative z-10 rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-[0_20px_50px_rgba(15,76,129,0.08)] aspect-[4/5] max-w-md mx-auto lg:max-w-none border border-neutral-100/50"
            >
              <img 
                src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=800&auto=format&fit=crop" 
                alt="Clinic Ambience" 
                loading="lazy"
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-950/90 via-primary-950/20 to-transparent" />
              
              {/* Floating Features Card inside the main image */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="absolute bottom-4 left-4 right-4 md:bottom-8 md:on-desktop p-5 md:p-6 bg-white/10 backdrop-blur-2xl border border-white/20 rounded-2xl md:rounded-[2rem] text-white"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-white rounded-xl shadow-lg">
                    {/* Tiny inline shield monogram */}
                    <svg className="w-6 h-6" viewBox="0 0 100 100" fill="none">
                      <rect width="100" height="100" rx="20" fill="#0F4C81" />
                      <path d="M50 18L76 28V58C76 71.5 65 81.5 50 85C35 81.5 24 71.5 24 58V28L50 18Z" stroke="white" strokeWidth="4" />
                      <path d="M38 58V42H44L50 51L56 42H62V58H56V48L50 57L44 48V58H38Z" fill="white" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-extrabold text-sm md:text-base leading-none text-white">Klinik Medic Prime</h3>
                    <p className="text-secondary-300 text-[8px] md:text-[9px] uppercase tracking-[0.2em] mt-1.5 font-bold">Seksyen 15 Shah Alam</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 gap-2 md:gap-2.5">
                  {features.slice(0, 3).map((item) => (
                    <div key={item} className="flex items-center gap-2 text-[10px] md:text-xs font-semibold">
                      <div className="w-4 h-4 rounded-full bg-secondary-500/20 flex items-center justify-center shrink-0">
                        <CheckCircle2 size={11} className="text-secondary-400 shrink-0" />
                      </div>
                      <span className="opacity-95 leading-tight">{item}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </motion.div>

            {/* Secondary doctor discussion image */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="absolute -top-4 -left-2 md:-top-12 md:-left-12 rounded-2xl md:rounded-[2rem] overflow-hidden border-4 md:border-[12px] border-white shadow-2xl z-20 w-[160px] md:w-[280px] lg:w-[360px] aspect-[16/10]"
            >
              <img 
                src="https://images.unsplash.com/photo-1581056771107-24ca5f033842?q=80&w=600&auto=format&fit=crop" 
                alt="Medical Practitioner" 
                loading="lazy"
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
            </motion.div>

            {/* Experience Badge */}
            <motion.div 
              animate={{ rotateZ: 360 }}
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
              className="absolute -bottom-6 -right-2 md:-bottom-10 md:-right-8 w-24 h-24 md:w-40 md:h-40 bg-white rounded-full flex items-center justify-center z-30 shadow-[0_20px_40px_rgba(15,76,129,0.12)] border-[5px] md:border-[10px] border-primary-50"
            >
              <div className="text-center">
                <div className="text-xl md:text-4xl font-extrabold text-primary-500 leading-none tracking-tight">15+</div>
                <div className="text-[7px] md:text-[10px] uppercase tracking-[0.15em] font-bold text-neutral-400 mt-1 leading-tight">Years<br/>Clinical</div>
              </div>
              <div className="absolute inset-1.5 md:inset-2.5 border-2 border-primary-100 border-dashed rounded-full" />
            </motion.div>
          </div>

        </div>
      </div>

      {/* Full Width Flowing Marquee Stats */}
      <div className="mt-20 border-y border-neutral-100 overflow-hidden w-full bg-neutral-50/50">
        <div className="h-[360px] md:h-[450px] relative">
          <FlowingMenu 
            items={flowingMenuItems} 
            bgColor="transparent"
            textColor="#0F4C81"
            marqueeBgColor="#0F4C81"
            marqueeTextColor="#ffffff"
            borderColor="#e2e8f0"
            speed={15}
          />
        </div>
      </div>
    </section>
  )
}
