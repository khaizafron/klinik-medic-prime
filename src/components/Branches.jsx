import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MapPin, Phone, Clock, MessageCircle, Navigation, Printer } from 'lucide-react'
import { getWaLink } from "../utils/whatsapp"

export default function Branches() {
  const [showMap, setShowMap] = useState(false)
  
  const waUrl = getWaLink("Hello Klinik Medic Prime Seksyen 15, I would like to book an appointment or ask for directions to the clinic.")

  // Only 1 location exists
  const branch = {
    name: 'Klinik Medic Prime Seksyen 15',
    tagline: 'Primary Healthcare Hub',
    address: '60G, Jalan Pahat, G15/G, Dataran Otomobil, Persiaran Selangor, Seksyen 15, 40200 Shah Alam, Selangor, Malaysia',
    phone: '03-5545 6060',
    mobile: '016-2494 122',
    fax: '+60 11-6950 4332',
    hours: [
      { day: 'Monday - Friday', time: '9:00 AM – 9:00 PM' },
      { day: 'Saturday', time: 'Closed' },
      { day: 'Sunday', time: '9:00 AM – 9:00 PM' }
    ],
    thumbnail: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=800&auto=format&fit=crop',
    // Real Klinik Medic Prime Dataran Otomobil Shah Alam location iframe
    mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3984.143761356499!2d101.5262104!3d3.0700595!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31cc4d3f3531c3b5%3A0xe74cebefc5d8a0c2!2sKlinik%20Medic%20Prime!5e0!3m2!1sen!2smy!4v1703211516000!5m2!1sen!2smy',
    mapLink: 'https://maps.app.goo.gl/95a2v3uD1EAsW2G17'
  }

  return (
    <section id="branches" className="py-24 bg-white overflow-hidden border-b border-neutral-100">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        
        {/* HEADER */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary-50 border border-primary-200 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00A6A6] animate-pulse" />
            <span className="text-primary-800 font-bold text-[10px] tracking-widest uppercase">Our Location</span>
          </div>
          
          <h2 className="text-3xl md:text-5xl font-extrabold text-primary-950 tracking-tight leading-tight">
            Contact & <span className="text-gradient">Visit Our Clinic</span>
          </h2>
          <p className="text-neutral-500 text-sm md:text-base max-w-2xl mx-auto mt-3">
            Located at Dataran Otomobil, Seksyen 15, Shah Alam, providing easy highways accessibility for health screenings, corporate wellness, and FOMEMA procedures.
          </p>
        </div>

        {/* SINGLE CENTRALIZED COMPONENT CARDS AREA */}
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-slate-50 rounded-[2.5rem] overflow-hidden border border-neutral-200 shadow-sm hover:shadow-xl transition-all duration-500"
          >
            {/* Map Area */}
            <div 
              className="relative h-96 overflow-hidden cursor-crosshair bg-neutral-900"
              onClick={() => setShowMap(!showMap)}
            >
              <AnimatePresence mode="wait">
                {showMap ? (
                  <motion.div
                    key="map"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 w-full h-full"
                  >
                    <iframe 
                       src={branch.mapEmbed}
                      width="100%" 
                      height="100%" 
                      style={{ border: 0 }} 
                      allowFullScreen="" 
                      loading="lazy" 
                      referrerPolicy="no-referrer-when-downgrade"
                      title={branch.name}
                    />
                  </motion.div>
                ) : (
                  <motion.div
                    key="thumbnail"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 w-full h-full"
                  >
                    <img 
                      src={branch.thumbnail} 
                      alt={branch.name} 
                      className="w-full h-full object-cover transition-transform duration-1000"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary-950/85 via-transparent to-transparent" />
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4">
                      <div className="bg-white/10 backdrop-blur-md px-6 py-3 rounded-2xl border border-white/20 flex items-center gap-3 text-white font-extrabold text-xs tracking-widest uppercase shadow-lg">
                        <Navigation size={16} className="text-secondary-400 animate-pulse" />
                        <span>Click to view interactive map</span>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Content Details Area */}
            <div className="p-8 md:p-12">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6 mb-8 pb-6 border-b border-neutral-200">
                <div>
                  <span className="inline-block px-3.5 py-1.5 bg-primary-100 text-primary-900 rounded-lg text-[10px] font-black uppercase tracking-widest mb-3">
                    {branch.tagline}
                  </span>
                  <h3 className="text-2xl md:text-3xl font-extrabold text-primary-950 tracking-tight leading-none">
                    {branch.name}
                  </h3>
                  <p className="text-[#00A6A6] text-xs font-semibold uppercase tracking-widest mt-2 font-mono">Dato' Dr. Simon Mariasusai</p>
                </div>
                <a 
                  href={branch.mapLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-14 h-14 bg-white border border-neutral-200 rounded-2xl shadow-sm flex items-center justify-center text-secondary-500 hover:text-primary-500 transition shrink-0"
                  title="Waze / Google Maps Navigation"
                >
                  <MapPin size={24} />
                </a>
              </div>

              {/* Grid Specifications */}
              <div className="grid md:grid-cols-2 gap-8 mb-8">
                <div className="space-y-4">
                  <div className="flex gap-4">
                    <div className="w-10 h-10 bg-primary-100 rounded-xl flex items-center justify-center text-primary-900 shrink-0">
                      <MapPin size={18} />
                    </div>
                    <p className="text-neutral-600 text-sm leading-relaxed font-semibold">{branch.address}</p>
                  </div>
                  
                  <div className="flex gap-4">
                    <div className="w-10 h-10 bg-primary-100 rounded-xl flex items-center justify-center text-primary-900 shrink-0">
                      <Phone size={18} />
                    </div>
                    <div>
                      <p className="text-neutral-500 text-xs font-bold uppercase tracking-wider">Office Telephone</p>
                      <a href={`tel:${branch.phone}`} className="text-primary-950 font-extrabold text-base hover:text-[#00A6A6] transition">
                        {branch.phone}
                      </a>
                      <p className="text-neutral-500 text-xs font-bold uppercase tracking-wider mt-2">WhatsApp Hub</p>
                      <a href={waUrl} target="_blank" rel="noopener noreferrer" className="text-primary-950 font-extrabold text-base hover:text-emerald-500 transition">
                        {branch.mobile}
                      </a>
                      <p className="text-neutral-500 text-xs font-semibold flex items-center gap-1.5 mt-2">
                        <Printer size={13} className="text-primary-500" />
                        <span>Fax: {branch.fax}</span>
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-neutral-200 shadow-sm h-fit">
                  <div className="flex items-center gap-3 mb-4 border-b border-neutral-100 pb-2">
                    <Clock size={16} className="text-secondary-500" />
                    <h4 className="text-xs font-black text-primary-950 uppercase tracking-widest">Clinic Operating Hours</h4>
                  </div>
                  
                  <div className="space-y-2.5">
                    {branch.hours.map((h, idx) => (
                      <div key={idx} className="flex justify-between items-center text-xs">
                        <span className="text-neutral-500 font-bold">{h.day}</span>
                        <span className={`font-extrabold ${h.time === 'Closed' ? 'text-red-500' : 'text-neutral-800'}`}>
                          {h.time}
                        </span>
                      </div>
                    ))}
                  </div>
                  <p className="text-[10px] text-neutral-400 italic mt-4 leading-normal">
                    * Patient registration ends 15 minutes before closing hour. Please bring physical employer authorization letter for panel/TPA processing.
                  </p>
                </div>
              </div>

              {/* CTA row button links */}
              <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-neutral-200">
                <a 
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-gradient-to-r from-primary-500 to-secondary-500 hover:from-primary-600 hover:to-secondary-600 text-white font-bold py-4 rounded-xl text-center flex items-center justify-center gap-2 shadow-md transition-all text-xs tracking-wider"
                >
                  <MessageCircle size={15} />
                  <span>CONTACT ON WHATSAPP</span>
                </a>
                <a 
                  href={branch.mapLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-white border border-neutral-200 hover:bg-neutral-50 text-neutral-850 font-bold py-4 rounded-xl text-center flex items-center justify-center gap-2 transition shadow-sm text-xs tracking-wider"
                >
                  <Navigation size={15} className="text-[#00A6A6]" />
                  <span>GET DIRECTIONS (GOOGLE MAPS)</span>
                </a>
              </div>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  )
}
