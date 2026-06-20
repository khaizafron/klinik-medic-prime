import React from 'react'
import { Play, ShieldCheck, Award, FlaskConical, Pill, Handshake, Shield } from 'lucide-react'
import { motion } from 'framer-motion'
import { getWaLink } from '../utils/whatsapp'

const trustBadges = [
  { 
    icon: ShieldCheck, 
    title: 'Klinik Berlesen', 
    desc: 'Berdaftar Rasmi KKM',
    img: 'https://images.unsplash.com/photo-1581056771107-24ca5f033842?q=80&w=400&auto=format&fit=crop'
  },
  { 
    icon: Award, 
    title: 'Doktor Bertauliah', 
    desc: 'Berdaftar MMC / KKP',
    img: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=400&auto=format&fit=crop'
  },
  { 
    icon: FlaskConical, 
    title: 'Diagnostik Lengkap', 
    desc: 'ECG & X-Ray Moden',
    img: 'https://images.unsplash.com/photo-1576086213369-97a306d36557?q=80&w=400&auto=format&fit=crop'
  },
  { 
    icon: Pill, 
    title: 'Ubat Bertauliah', 
    desc: 'Farmasi Standard KKM',
    img: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=400&auto=format&fit=crop'
  },
  { 
    icon: Handshake, 
    title: 'Panel PMCare', 
    desc: 'Klinik Panel Sah',
    img: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=400&auto=format&fit=crop'
  },
  { 
    icon: Shield, 
    title: 'Kemudahan Mesra', 
    desc: 'Laluan Kerusi Roda',
    img: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=400&auto=format&fit=crop'
  },
]

export default function Trust() {
  const [isPlaying, setIsPlaying] = React.useState(false)
  const waUrl = getWaLink("Salam sejahtera Klinik Medic Prime Seksyen 15, saya ingin membuat tempahan janji temu rundingan rawatan.")

  return (
    <section id="trust" className="relative py-28 bg-slate-50 overflow-hidden border-y border-neutral-100">
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/cubes.png")' }} />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-secondary-500 font-extrabold text-xs tracking-[0.3em] uppercase mb-4">Integriti & Kepercayaan</p>
          <h2 className="text-4xl md:text-5xl font-extrabold text-primary-950 leading-tight mb-6 tracking-tight">
            Dipercayai Oleh Korporat <br />
            <span className="text-gradient">& Komuniti Setempat</span>
          </h2>
          <p className="text-neutral-500 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            Menyertai ribuan warga kerja industri, pesakit FOMEMA, panel organisasi utama serta keluarga di Seksyen 15 Shah Alam yang mengutamakan kelengkapan diagnostik bertaraf premium kami.
          </p>
        </motion.div>

        {/* Video virtual tour presentation card */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="relative max-w-5xl mx-auto rounded-[2rem] md:rounded-[2.5rem] overflow-hidden shadow-xl shadow-primary-950/5 group border border-neutral-200"
        >
          <div className="relative aspect-video bg-neutral-900 overflow-hidden">
            {!isPlaying ? (
              <div 
                className="absolute inset-0 w-full h-full cursor-pointer group"
                onClick={() => setIsPlaying(true)}
              >
                {/* Clean medical center generic thumbnail holding high quality image */}
                <img 
                  src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=1200&auto=format&fit=crop" 
                  alt="Klinik Medic Prime Seksyen 15" 
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary-950/85 via-transparent to-transparent" />

                {/* Inner UI element */}
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-16 h-16 md:w-20 md:h-20 bg-white/10 backdrop-blur-xl border border-white/20 rounded-full flex items-center justify-center mb-4 md:mb-6 shadow-2xl relative"
                  >
                    <Play size={20} className="text-white fill-white ml-1" />
                    <div className="absolute -inset-2 border border-white/10 rounded-full animate-ping opacity-15" />
                  </motion.div>
                  <h3 className="text-white text-lg md:text-3xl font-extrabold mb-1 tracking-tight drop-shadow-lg">Mengenai Kemudahan Kami</h3>
                  <p className="text-secondary-200 text-xs md:text-base font-medium tracking-wide drop-shadow-md">Tonton virtual tour makmal X-Ray & ECG</p>
                </div>
              </div>
            ) : (
              <iframe
                className="absolute inset-0 w-full h-full"
                src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1"
                title="Klinik Medic Prime Walkthrough"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            )}
          </div>

          {/* Video bottom control information panel */}
          <div className="bg-neutral-950 px-6 py-5 md:px-10 md:py-6 flex flex-col md:flex-row items-center justify-between gap-4 border-t border-white/10">
            <div className="flex items-center gap-3 text-center md:text-left">
              <div className="hidden md:block w-1 h-10 bg-secondary-500 rounded-full" />
              <div>
                <p className="text-white font-extrabold text-xs sm:text-sm md:text-base leading-tight">"Komited membekalkan saringan perubatan profesional."</p>
                <p className="text-secondary-400 text-[10px] md:text-xs uppercase tracking-widest font-bold mt-1">Dato' Dr. Simon Mariasusai — Klinik Medic Prime</p>
              </div>
            </div>
            
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full md:w-auto bg-gradient-to-r from-primary-500 to-secondary-500 text-white font-bold px-6 py-3 rounded-xl hover:from-primary-600 hover:to-secondary-600 shadow-lg text-xs tracking-wider text-center"
            >
              HUBUNGI RUNGI PENGURUSAN
            </a>
          </div>
        </motion.div>

        {/* Dynamic Trust Card Grid responsive layout */}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6 mt-16 md:mt-24">
          {trustBadges.map((item, index) => (
            <motion.div 
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="relative group aspect-square rounded-2xl overflow-hidden shadow-md border border-neutral-200/50 hover:shadow-xl transition-all duration-300"
            >
              {/* Background Image */}
              <img 
                src={item.img} 
                alt={item.title} 
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              
              {/* Darkening Gradient inside the Card */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary-950/95 via-primary-950/50 to-transparent" />

              {/* Card Contents */}
              <div className="absolute inset-0 p-4 flex flex-col justify-end items-center text-center z-10">
                {/* Custom circle holding the icon */}
                <div className="w-10 h-10 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl flex items-center justify-center mb-2 group-hover:bg-secondary-500 group-hover:border-secondary-400 transition-all duration-300">
                  <item.icon size={18} className="text-white" />
                </div>

                <h4 className="text-xs md:text-sm font-extrabold text-white mb-0.5 tracking-tight group-hover:text-secondary-300 transition-colors">
                  {item.title}
                </h4>

                <p className="text-neutral-300 text-[8px] md:text-[9.5px] font-bold uppercase tracking-widest leading-none">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
