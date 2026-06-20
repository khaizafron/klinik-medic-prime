import React, { useState, useEffect, useRef } from 'react'
import { 
  ArrowRight, 
  Stethoscope, 
  Baby, 
  FlaskConical, 
  X, 
  CheckCircle2, 
  MessageCircle, 
  Calendar, 
  HeartPulse, 
  UserCheck, 
  Sparkles,
  ChevronRight,
  Info,
  Loader2,
  ShieldCheck
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate, useParams } from 'react-router-dom'
import { getWaLink } from '../utils/whatsapp'

const BOOKING_URL = getWaLink("Hello, I am interested in booking a health screening appointment at Klinik Medic Prime Section 15 Shah Alam.")

const slugify = (value) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')

const getServiceSlug = (service) => service?.slug || (service?.name ? slugify(service.name) : '')

const parsePriceValue = (price) => {
  if (!price) return null

  const normalized = String(price).trim().toUpperCase()
  if (normalized === 'PERCUMA' || normalized === 'FREE') {
    return 0
  }

  const match = normalized.match(/[\d,.]+/)
  if (!match) return null

  return Number(match[0].replace(/,/g, ''))
}

const formatPriceValue = (value) => {
  if (value === null || Number.isNaN(value)) return ''
  if (value === 0) return 'FREE'
  return `RM${value}`
}

const getLowestPrice = (service) => {
  const prices = []

  if (service?.price) {
    const value = parsePriceValue(service.price)
    if (value !== null) prices.push(value)
  }

  service?.options?.forEach((opt) => {
    const value = parsePriceValue(opt.price)
    if (value !== null) prices.push(value)
  })

  service?.groups?.forEach((group) => {
    group.items?.forEach((item) => {
      const value = parsePriceValue(item.price)
      if (value !== null) prices.push(value)
    })
  })

  if (!prices.length) return ''

  return formatPriceValue(Math.min(...prices))
}

const categories = [
  {
    icon: Stethoscope,
    label: 'GENERAL TREATMENT',
    color: 'from-[#0F4C81] to-[#00A6A6]',
    services: [
      {
        id: 'rawatan-umum',
        slug: 'rawatan-umum',
        type: 'multi',
        name: 'General Medicine & Chronic Illness',
        image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=800',
        desc: 'Primary consultation sessions for daily family medical checkups, acute illness healthcare, and periodic chronic disease monitoring.',
        for: 'All age groups',
        benefits: ['In-depth clinical diagnosis', 'KKM-registered medication prescriptions', 'Regular follow-up inspections & care'],
        options: [
          {
            name: 'General Medicine Consultation',
            desc: 'Physical checkups and medication management for fever, cough, flu, allergies, and sudden asthma attacks.',
            bookingLink: getWaLink('Hello Klinik Medic Prime, I would like to reserve a slot for a General Medicine Consultation.')
          },
          {
            name: 'Chronic Illness Treatment',
            desc: 'Careful monitoring of Diabetes, Hypertension (High Blood Pressure), and High Cholesterol.',
            bookingLink: getWaLink('Hello Klinik Medic Prime, I would like to reserve a slot for Chronic Illness Treatment.')
          },
          {
            name: 'Nebulizer Consultation Package',
            desc: 'Critical respiratory passage support for cases of chest-tightening cough or sudden shortness of breath.',
            bookingLink: getWaLink('Hello Klinik Medic Prime, I would like to receive Nebulizer treatment.')
          },
          {
            name: 'Regular Health Monitoring',
            desc: 'Medication reviews, weight tracking, heartbeat checks, and healthy diet planning.',
            bookingLink: getWaLink('Hello Klinik Medic Prime, I would like to book a Regular Health Monitoring session.')
          }
        ]
      }
    ]
  },
  {
    icon: UserCheck,
    label: 'HEALTH SCREENING',
    color: 'from-[#0F4C81] to-teal-600',
    services: [
      {
        id: 'saringan-pekerjaan',
        slug: 'saringan-pekerjaan',
        type: 'multi',
        name: 'Occupational Health & FOMEMA Screenings',
        image: 'https://images.unsplash.com/photo-1527689368864-3a821dbccc34?auto=format&fit=crop&q=80&w=800',
        desc: 'Certified examinations under highly qualified Board Occupational Health Doctors (OHDs) and integrated FOMEMA programs.',
        for: 'Industrial workers, corporate employees & expatriates',
        benefits: ['NIOSH-Certified OHD Examinations', 'Fast online FOMEMA registrations', 'Fully processed official medical forms'],
        options: [
          {
            name: 'FOMEMA Foreign Workers Screening',
            desc: 'Mandatory complete clinical screening for foreign workers (clinical exam, urine, blood test, & Chest X-Ray).',
            price: 'RM120',
            bookingLink: getWaLink('Hello Klinik Medic Prime, I would like to register a FOMEMA Foreign Worker Screening.')
          },
          {
            name: 'Pre-Employment Medical Check-Up',
            desc: 'Standard pre-employment checkup evaluating physical and mental fitness fitting employer mandates.',
            price: 'RM80',
            bookingLink: getWaLink('Hello Klinik Medic Prime, I would like to book a Pre-Employment Medical Check-Up.')
          },
          {
            name: 'GDL / PSV / Grab License Screening',
            desc: 'Physical examinations and JPJ L8 professional driving fitness forms for public transport & heavy vehicles.',
            price: 'RM80',
            bookingLink: getWaLink('Hello Klinik Medic Prime, I would like to do a GDL/PSV/Grab license screening.')
          },
          {
            name: 'Corporate Occupational Health Screening',
            desc: 'Ergonomic consultations, industrial noise reviews, and hazardous chemical health checkups based on DOSH guidelines.',
            bookingLink: getWaLink('Hello Klinik Medic Prime, I would like to fetch corporate quote packages / info for corporate health screenings.')
          }
        ]
      }
    ]
  },
  {
    icon: FlaskConical,
    label: 'DIAGNOSTICS',
    color: 'from-emerald-600 to-[#00A6A6]',
    services: [
      {
        id: 'diagnostik',
        slug: 'diagnostik',
        type: 'multi',
        name: 'Advanced Diagnostics, X-Ray & ECG',
        image: 'https://images.unsplash.com/photo-1581093588401-fbb62a02f120?auto=format&fit=crop&q=80&w=800',
        desc: 'In-house high-speed digital imaging infrastructure designed for precise diagnostic findings and cardiovascular analysis.',
        for: 'All regular and screening patients',
        benefits: ['Licensed digital X-Ray machines', 'Immediate ECG heart test screenings', 'Instant clinical reporting and image reviews'],
        options: [
          {
            name: 'In-House Chest X-Ray',
            desc: 'Modern high-contrast chest X-ray imaging for lung screenings, FOMEMA, or group health evaluations.',
            bookingLink: getWaLink('Hello Klinik Medic Prime, I would like to reserve an appointment slot for a Chest X-Ray.')
          },
          {
            name: 'Cardiac ECG Test (Electrocardiogram)',
            desc: 'Heartbeat sensory testing to evaluate arrhythmias, palpitations, or premature indicators of chest pain.',
            price: 'RM40',
            bookingLink: getWaLink('Hello Klinik Medic Prime, I am interested in booking a Cardiac ECG test.')
          },
          {
            name: 'Laboratory Screens & Comprehensive Blood Panel',
            desc: 'Evaluating lipid parameters, diabetic hemoglobin HbA1c status, liver enzymes, renal pathways, uric acid levels, and urinalysis.',
            bookingLink: getWaLink('Hello Klinik Medic Prime, I would like to book a laboratory blood panel.')
          }
        ]
      }
    ]
  },
  {
    icon: HeartPulse,
    label: 'PREVENTION',
    color: 'from-pink-600 to-red-500',
    services: [
      {
        id: 'vaksinasi',
        slug: 'vaksinasi',
        type: 'multi',
        name: 'Immunization & Preventive Vaccinations',
        image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800',
        desc: 'Ensuring cold-chain managed top-tier vaccination systems guarding you and your workforce against dangerous contagious pathogens.',
        for: 'Food handlers, travelers, expatriates & adult individuals',
        benefits: ['KKM-registered official vaccines', 'KKM cold-chain temperature surveillance compliance', 'Official vaccination cards & certifications'],
        options: [
          {
            name: 'Typhoid Injection (Food Handler Vaccine)',
            desc: 'Mandatory municipal vaccine for food handlers legal compliance throughout Shah Alam.',
            price: 'RM80',
            bookingLink: getWaLink('Hello Klinik Medic Prime, I would like to coordinate a Typhoid injection.')
          },
          {
            name: 'Seasonal Influenza Vaccination',
            desc: 'Comprehensive quadrivalent protection safeguarding against seasonal influenza outbreaks (recommended annually).',
            price: 'RM85',
            bookingLink: getWaLink('Hello Klinik Medic Prime, I would like to get the Influenza vaccine.')
          },
          {
            name: 'Anti-Tetanus Injection',
            desc: 'Effective lockjaw infection prevention following injuries or contact with contaminated materials.',
            bookingLink: getWaLink('Hello Klinik Medic Prime, I would like to get an Anti-Tetanus vaccine.')
          }
        ]
      }
    ]
  },
  {
    icon: Baby,
    label: 'MOTHER & CHILD',
    color: 'from-blue-600 to-blue-400',
    services: [
      {
        id: 'kesihatan-keluarga',
        slug: 'kesihatan-keluarga',
        type: 'multi',
        name: 'Maternal & Pediatric Care',
        image: 'https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&q=80&w=800',
        desc: 'Routine health monitoring for expectant mothers, blood glucose tracking, fetal ultrasounds, and developmental pediatric wellness checkups.',
        for: 'Pregnant women, infants, young children, and women',
        benefits: ['Excellent visual fetal ultrasound imaging', 'Detailed infant growth reviews by accredited medical doctors', 'Family planning guidance in a highly friendly environment'],
        options: [
          {
            name: 'Maternal Antenatal Check-Up',
            desc: 'Full-pregnancy monitor mapping hemoglobin levels, visual urine checks, and cardiovascular monitoring.',
            bookingLink: getWaLink('Hello Klinik Medic Prime, I want to arrange an Antenatal Check-up slot.')
          },
          {
            name: 'Fetal Ultrasound Imaging (Growth Scan)',
            desc: 'Advanced 2D imaging analyzing baby development, amniotic fluid metrics, and fetal positioning.',
            bookingLink: getWaLink('Hello Klinik Medic Prime, I am looking to book a baby ultrasound scan.')
          },
          {
            name: 'Gestational Sugar Screen (MOGTT)',
            desc: 'Standardized oral glucose test identifying gestational diabetes mellitus indicators.',
            bookingLink: getWaLink('Hello Klinik Medic Prime, I would like to secure an MOGTT screening appointment.')
          },
          {
            name: 'Family Planning & Women\'s Health',
            desc: 'Empathetic family planning (depo shots), cervical Pap Smears, HPV DNA diagnostics, and common gynecological support.',
            bookingLink: getWaLink('Hello Klinik Medic Prime, I would like to schedule a Family Planning or Women\'s Health consultation.')
          }
        ]
      }
    ]
  },
  {
    icon: Sparkles,
    label: 'SPECIAL PROCEDURES',
    color: 'from-amber-500 to-orange-400',
    services: [
      {
        id: 'prosedur-khas',
        slug: 'prosedur-khas',
        type: 'multi',
        name: 'Minor Procedures & Managed Therapies',
        image: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&q=80&w=800',
        desc: 'Minor clinical procedures under strict antiseptic standards along with custom therapeutic replacement treatments.',
        for: 'All suitable patients',
        benefits: ['Strictly sterile and fully safe procedure rooms', 'High-grade localized anesthetic administration', 'Comprehensive aftercare instruction by senior practitioners'],
        options: [
          {
            name: 'KKM-Authorized Methadone Therapy',
            desc: 'Regulated treatment counseling and therapeutic Methadone dosage management under valid KKM guidelines.',
            bookingLink: getWaLink('Hello Klinik Medic Prime, I would like to inquire about the Methadone Therapy program.')
          },
          {
            name: 'Wound Suture & Dressing Care',
            desc: 'Sterile wound dressings, clinical suturing of minor lacerations, and expert suture removals.',
            bookingLink: getWaLink('Hello Klinik Medic Prime, I want to book wound care / dressing services.')
          },
          {
            name: 'Minor Surgery',
            desc: 'Incision & drainage (I&D) of cysts or abscesses, lipoma removal, or sebaceous cyst excision under local sedation.',
            bookingLink: getWaLink('Hello Klinik Medic Prime, I would like to schedule a Minor Surgery procedure.')
          },
          {
            name: 'Ingrown Nail Treatment (Nail Avulsion)',
            desc: 'Surgical removal of damaged or painful ingrown fingernails/toenails under local anesthesia.',
            bookingLink: getWaLink('Hello Klinik Medic Prime, I want to schedule a Nail Avulsion appointment.')
          },
          {
            name: 'Ear Irrigation (Ear Syringing)',
            desc: 'Safe and rapid irrigation of impacted cerumen (ear wax) to alleviate hearing discomfort instantly.',
            bookingLink: getWaLink('Hello Klinik Medic Prime, I would like to register a slot for Ear Syringing.')
          }
        ]
      }
    ]
  }
]

function ServiceModal({ service, onClose }) {
  const [isLoading, setIsLoading] = useState(true)
  const lowestPrice = getLowestPrice(service)

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 500)
    return () => clearTimeout(timer)
  }, [service])

  useEffect(() => {
    if (!service) return

    const originalTitle = document.title
    const descriptionMeta = document.querySelector('meta[name="description"]')
    const originalDescription = descriptionMeta?.getAttribute('content')
    const nextDescription =
      service.desc.length > 150 ? `${service.desc.slice(0, 147)}...` : service.desc

     document.title = `${service.name} | Klinik Medic Prime Section 15 Shah Alam`
    descriptionMeta?.setAttribute('content', nextDescription)

    return () => {
      document.title = originalTitle
      if (descriptionMeta && originalDescription !== null) {
        descriptionMeta.setAttribute('content', originalDescription)
      }
    }
  }, [service])

  if (!service) return null

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[110] flex items-start justify-center pt-6 md:pt-16 px-4 bg-sky-950/60 backdrop-blur-md overflow-y-auto pb-10"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, y: 40, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          exit={{ scale: 0.9, y: 40, opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="bg-white rounded-[2rem] md:rounded-[2.5rem] w-full max-w-5xl shadow-2xl overflow-hidden relative"
          onClick={(e) => e.stopPropagation()}
        >
          {isLoading ? (
            <div className="h-[400px] md:h-[500px] flex flex-col items-center justify-center gap-4">
              <Loader2 className="w-10 h-10 text-primary-500 animate-spin" />
              <p className="text-neutral-400 font-bold text-xs uppercase tracking-widest">Loading Details...</p>
            </div>
          ) : (
            <div className="flex flex-col lg:flex-row h-full max-h-[90vh] lg:max-h-[85vh]">
              {/* LEFT SIDE: CONTENT */}
              <div className="flex-1 overflow-y-auto custom-scrollbar">
                {/* HERO SECTION */}
                <div className="relative h-32 md:h-48 lg:h-80">
                  <img 
                    src={service.image} 
                    alt={service.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-white via-white/40 to-transparent" />
                  
                  <div className="absolute bottom-0 left-0 p-4 md:p-8 lg:p-10">
                    <span className="inline-block px-3 py-1 bg-gradient-to-r from-[#0F4C81] to-[#00A6A6] text-white text-[8px] md:text-[9px] lg:text-[10px] font-black rounded-full uppercase tracking-widest mb-1 md:mb-3">
                      {service.type === 'multi' || service.type === 'grouped' ? 'Core Package' : 'Focused Treatment'}
                    </span>
                    <h3 className="text-lg md:text-3xl lg:text-5xl font-black text-primary-950 leading-tight">
                      {service.name}
                    </h3>
                    {lowestPrice && (
                      <p className="mt-2 inline-flex items-center px-3 py-1 rounded-full bg-white/90 text-primary-900 text-[10px] md:text-xs font-black uppercase tracking-widest border border-neutral-150">
                        Rates starting from {lowestPrice}
                      </p>
                    )}
                  </div>
                  
                  {/* CLOSE BUTTON MOBILE */}
                  <button 
                    onClick={onClose}
                    className="lg:hidden absolute top-4 right-4 z-30 w-10 h-10 bg-black/20 hover:bg-black/40 text-white rounded-full flex items-center justify-center backdrop-blur-md transition-all"
                  >
                    <X size={20} />
                  </button>
                </div>

                <div className="p-4 md:p-8 lg:p-10 space-y-6 md:space-y-10">
                  {/* DESCRIPTION */}
                  <section>
                    <h4 className="text-[10px] md:text-xs font-black text-[#00A6A6] uppercase tracking-[0.2em] mb-2 md:mb-4 flex items-center gap-2">
                      <Info size={14} />
                      About this Service
                    </h4>
                    <p className="text-neutral-600 text-xs md:text-base leading-relaxed">
                      {service.desc}
                    </p>
                  </section>

                  {/* SERVICE LIST / DETAILS */}
                  {service.type === 'single' ? (
                    <div className="grid md:grid-cols-2 gap-8">
                      <div>
                        <h4 className="text-[10px] md:text-xs font-black text-[#0F4C81] uppercase tracking-widest mb-4">Benefits</h4>
                        <ul className="space-y-3">
                          {service.benefits.map((b) => (
                            <li key={b} className="flex gap-3 text-neutral-600 text-sm md:text-base font-medium">
                              <CheckCircle2 size={18} className="text-emerald-500 shrink-0" />
                              {b}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="text-[10px] md:text-xs font-black text-[#0F4C81] uppercase tracking-widest mb-4">Process</h4>
                        <div className="space-y-4">
                          {service.steps.map((step, i) => (
                            <div key={step} className="flex items-center gap-4">
                              <div className="w-8 h-8 bg-neutral-50 text-primary-500 rounded-xl flex items-center justify-center text-xs font-black border border-neutral-200">
                                {i + 1}
                              </div>
                              <p className="text-neutral-600 text-sm md:text-base font-semibold">{step}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  ) : service.type === 'grouped' ? (
                    <div className="space-y-10 md:space-y-12">
                      {service.groups.map((group) => (
                        <section key={group.title}>
                          <h4 className="text-[10px] md:text-xs font-black text-[#0F4C81] uppercase tracking-widest mb-4 md:mb-6 flex items-center gap-2">
                            <div className="w-1.5 h-4 bg-gradient-to-r from-[#0F4C81] to-[#00A6A6] rounded-full" />
                            {group.title}
                          </h4>
                          <div className="grid gap-4">
                            {group.items.map((opt) => (
                              <div 
                                key={opt.name}
                                className="group p-4 md:p-5 bg-neutral-50 rounded-[1.5rem] md:rounded-[2rem] border border-neutral-150 hover:border-primary-200 hover:bg-white hover:shadow-xl hover:shadow-primary-900/5 transition-all duration-300"
                              >
                                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 md:gap-6">
                                  <div className="flex-1">
                                    <h5 className="font-black text-primary-950 text-sm md:text-lg group-hover:text-primary-500 transition-colors mb-1">{opt.name}</h5>
                                    <p className="text-neutral-500 text-[10px] md:text-sm leading-relaxed mb-2 md:mb-3">{opt.desc}</p>
                                    {opt.suitable && (
                                      <div className="flex items-center gap-2">
                                        <span className="text-[8px] md:text-[9px] font-black text-primary-600 bg-primary-50 px-2 py-0.5 rounded uppercase tracking-wider border border-primary-100">Suitable For:</span>
                                        <span className="text-[10px] md:text-xs font-bold text-neutral-600">{opt.suitable}</span>
                                      </div>
                                    )}
                                  </div>
                                  <div className="flex flex-col sm:flex-row md:flex-col items-start sm:items-center md:items-end justify-between gap-3 md:gap-4 shrink-0 pt-3 md:pt-0 border-t md:border-t-0 border-neutral-100">
                                    {opt.price ? (
                                      <div className="text-left md:text-right">
                                        <p className="text-sm md:text-xl font-black text-secondary-600">{opt.price}</p>
                                      </div>
                                    ) : null}
                                    <div className="flex gap-2 w-full sm:w-auto">
                                      <a 
                                        href={opt.bookingLink || BOOKING_URL}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex-1 sm:flex-none px-3 md:px-4 py-2 md:py-2.5 bg-white border border-neutral-200 text-primary-600 hover:bg-primary-50 hover:border-primary-200 rounded-xl flex items-center justify-center gap-2 transition-all text-[9px] md:text-[10px] font-black uppercase tracking-widest"
                                      >
                                        <MessageCircle size={14} className="text-emerald-500" />
                                        INQUIRE
                                      </a>
                                      <a 
                                        href={opt.bookingLink || BOOKING_URL}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex-1 sm:flex-none px-4 md:px-5 py-2 md:py-2.5 bg-[#0F4C81] text-white text-[9px] md:text-[10px] font-black rounded-xl hover:bg-[#00A6A6] hover:shadow-lg transition-all flex items-center justify-center gap-2 uppercase tracking-widest"
                                      >
                                        BOOK NOW
                                        <ChevronRight size={14} />
                                      </a>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </section>
                      ))}
                    </div>
                  ) : (
                    <section>
                      <h4 className="text-[10px] md:text-xs font-black text-primary-950 uppercase tracking-widest mb-6">Available Options</h4>
                      <div className="grid gap-4">
                        {service.options.map((opt) => (
                          <div 
                            key={opt.name}
                            className="group p-4 md:p-5 bg-neutral-50 rounded-[1.5rem] md:rounded-[2rem] border border-neutral-150 hover:border-[#00A6A6] hover:bg-white hover:shadow-xl hover:shadow-[#0F4C81]/5 transition-all duration-300"
                          >
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 md:gap-6">
                              <div className="flex-1">
                                <h5 className="font-black text-primary-950 text-sm md:text-lg group-hover:text-primary-500 transition-colors mb-1">{opt.name}</h5>
                                <p className="text-neutral-500 text-[10px] md:text-sm leading-relaxed mb-2 md:mb-3">{opt.desc}</p>
                                {opt.suitable && (
                                  <div className="flex items-center gap-2">
                                    <span className="text-[8px] md:text-[9px] font-black text-primary-600 bg-primary-50 px-2 py-0.5 rounded uppercase tracking-wider border border-primary-100">Suitable For:</span>
                                    <span className="text-[10px] md:text-xs font-bold text-neutral-600">{opt.suitable}</span>
                                  </div>
                                )}
                              </div>
                              <div className="flex flex-col sm:flex-row md:flex-col items-start sm:items-center md:items-end justify-between gap-3 md:gap-4 shrink-0 pt-3 md:pt-0 border-t md:border-t-0 border-neutral-200">
                                {opt.price ? (
                                  <div className="text-left md:text-right">
                                    <p className="text-sm md:text-xl font-black text-secondary-600">{opt.price}</p>
                                  </div>
                                ) : null}
                                <div className="flex gap-2 w-full sm:w-auto">
                                  <a 
                                    href={opt.bookingLink || BOOKING_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex-1 sm:flex-none px-3 md:px-4 py-2 md:py-2.5 bg-white border border-neutral-200 text-primary-600 hover:bg-primary-50 hover:border-primary-200 rounded-xl flex items-center justify-center gap-2 transition-all text-[9px] md:text-[10px] font-black uppercase tracking-widest"
                                  >
                                    <MessageCircle size={14} className="text-emerald-500" />
                                    INQUIRE
                                  </a>
                                  <a 
                                    href={opt.bookingLink || BOOKING_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex-1 sm:flex-none px-4 md:px-5 py-2 md:py-2.5 bg-[#0F4C81] text-white text-[9px] md:text-[10px] font-black rounded-xl hover:bg-[#00A6A6] hover:shadow-lg transition-all flex items-center justify-center gap-2 uppercase tracking-widest"
                                  >
                                    BOOK NOW
                                    <ChevronRight size={14} />
                                  </a>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </section>
                  )}
                </div>
              </div>

              {/* RIGHT SIDE: CTA PANEL (Sticky on Desktop, Compact Footer on Mobile) */}
              <div className="w-full lg:w-[380px] bg-white lg:bg-neutral-50 border-t border-neutral-100 p-4 md:p-6 lg:p-10 flex flex-col justify-between shrink-0">
                <div className="space-y-8">
                  <div className="hidden lg:flex justify-end">
                    <button 
                      onClick={onClose}
                      className="w-12 h-12 bg-white border border-neutral-200 text-neutral-400 hover:text-primary-500 hover:border-primary-200 rounded-2xl flex items-center justify-center transition-all shadow-sm active:scale-95"
                    >
                      <X size={24} />
                    </button>
                  </div>

                  <div className="space-y-4 lg:space-y-6">
                    <div className="lg:bg-white lg:p-6 lg:rounded-3xl lg:border lg:border-neutral-200/60 lg:shadow-sm">
                      <h5 className="hidden lg:block text-primary-950 font-black text-sm uppercase tracking-widest mb-4">Quick Actions</h5>
                      <div className="flex flex-row lg:flex-col gap-2 lg:gap-3 items-center">

                        {/* 🔥 BACK BUTTON (MOBILE ONLY) */}
                        <button
                          onClick={onClose}
                          className="lg:hidden w-10 h-10 rounded-full bg-slate-200 text-neutral-700 flex items-center justify-center shadow-md shrink-0"
                        >
                          ←
                        </button>

                        {/* TEMUJANJI */}
                        <a 
                          href={BOOKING_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 lg:w-full bg-[#0F4C81] hover:bg-[#00A6A6] text-white font-black py-3 md:py-3.5 lg:py-4 rounded-xl lg:rounded-2xl flex items-center justify-center gap-2 lg:gap-3 transition-all text-[8px] md:text-[10px] lg:text-xs tracking-widest uppercase"
                        >
                          <Calendar size={14} />
                          APPOINTMENT
                        </a>

                        {/* WHATSAPP */}
                        <a 
                          href={getWaLink(
                            `Hello Klinik Medic Prime Section 15, I would like to book an appointment or inquire further about the service: ${service.name}.`
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 lg:w-full bg-emerald-500 hover:bg-emerald-600 text-white font-black py-3 md:py-3.5 lg:py-4 rounded-xl lg:rounded-2xl flex items-center justify-center gap-2 lg:gap-3 transition-all text-[8px] md:text-[10px] lg:text-xs tracking-widest uppercase"
                        >
                          <MessageCircle size={14} />
                          WHATSAPP
                        </a>

                      </div>
                    </div>

                    <div className="hidden lg:flex items-center gap-4 p-4 bg-emerald-50 border border-emerald-100 rounded-2xl">
                      <div className="w-10 h-10 bg-emerald-500 text-white rounded-xl flex items-center justify-center shrink-0">
                        <ShieldCheck size={20} />
                      </div>
                      <div>
                        <p className="text-emerald-900 font-black text-[10px] uppercase tracking-widest">MOH Registered Clinic</p>
                        <p className="text-emerald-600/70 text-[9px] font-bold">Dato' Dr. Simon Mariasusai</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="hidden lg:block mt-10 lg:mt-0 pt-6 border-t border-neutral-200/60 text-center">
                  <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Klinik Medic Prime © 2026</p>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

export default function Services({ onModalToggle }) {
  const [selected, setSelected] = useState(null)
  const navigate = useNavigate()
  const { slug } = useParams()
  const closingRef = useRef(false)
  const openTimerRef = useRef(null)

  useEffect(() => {
    onModalToggle?.(Boolean(selected))
  }, [selected, onModalToggle])

  const openServiceAfterScroll = (service) => {
    const nextSlug = getServiceSlug(service)
    const target = document.getElementById(nextSlug) || document.getElementById('services')

    if (openTimerRef.current) {
      clearTimeout(openTimerRef.current)
    }

    if (target) {
      const y = target.getBoundingClientRect().top + window.scrollY - 100
      window.scrollTo({ top: Math.max(y, 0), behavior: 'smooth' })
    }

    openTimerRef.current = setTimeout(() => {
      if (!closingRef.current) {
        setSelected((current) => (getServiceSlug(current) === nextSlug ? current : service))
      }
    }, 450)
  }

  useEffect(() => {
    if (!slug) {
      closingRef.current = false
      return
    }

    if (closingRef.current) return

    const matchingService = categories
      .flatMap((cat) => cat.services)
      .find((svc) => getServiceSlug(svc) === slug)

    if (matchingService && getServiceSlug(selected || {}) !== slug) {
      openServiceAfterScroll(matchingService)
    }
  }, [slug, selected])

  const handleServiceClick = (service) => {
    closingRef.current = false
    const nextSlug = getServiceSlug(service)

    if (slug === nextSlug) {
      openServiceAfterScroll(service)
      return
    }

    navigate(`/services/${nextSlug}`)
  }

  const handleModalClose = () => {
    closingRef.current = true
    if (openTimerRef.current) {
      clearTimeout(openTimerRef.current)
    }
    setSelected(null)
    navigate('/', { replace: true, state: { preserveScroll: true } })
  }

  return (
    <section id="services" className="py-20 md:py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 md:mb-24"
        >
          <p className="text-[#00A6A6] font-bold text-xs tracking-[0.3em] uppercase mb-4">Clinical Core</p>
          <h2 className="text-3xl md:text-6xl font-black text-primary-950 leading-tight mb-6">
            Comprehensive Care <br className="md:hidden" />
            <span className="text-gradient">& Digital Diagnostics</span>
          </h2>
          <p className="text-neutral-500 text-sm md:text-lg max-w-2xl mx-auto">
            High-quality primary care extending from standard family treatments and maternal checkups to comprehensive OHD and corporate employee coverage.
          </p>
        </motion.div>

        <div className="space-y-20 md:space-y-32">
          {categories.map((cat, ci) => {
            const Icon = cat.icon
            return (
              <div key={cat.label}>
                {/* Category Header */}
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="flex items-center gap-4 md:gap-6 mb-8 md:mb-12"
                >
                  <div className={`w-14 h-14 md:w-20 md:h-20 bg-gradient-to-br ${cat.color} rounded-2xl md:rounded-[2rem] flex items-center justify-center shadow-2xl shadow-primary-900/10 relative group`}>
                    <Icon size={24} className="text-white relative z-10 md:size-8" />
                    <div className="absolute inset-0 bg-white/20 rounded-2xl md:rounded-[2rem] scale-0 group-hover:scale-100 transition-transform duration-500" />
                  </div>
                  <div>
                    <h3 className="text-xl md:text-3xl font-black text-primary-950 tracking-tight uppercase">{cat.label}</h3>
                    <div className="h-1 md:h-1.5 w-12 md:w-16 bg-[#00A6A6] rounded-full mt-1 md:mt-2" />
                  </div>
                </motion.div>

                {/* Service Cards */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
                  {cat.services.map((svc, index) => {
                    const lowestPrice = getLowestPrice(svc)
                    const hideCardPrice = svc.id === 'medical-checkup-asas' // legacy check

                    return (
                      <motion.button
                        key={svc.name}
                        id={slugify(svc.name)}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        onClick={() => handleServiceClick(svc)}
                        className="group scroll-mt-28 text-left bg-white rounded-[2rem] md:rounded-[3rem] overflow-hidden border border-neutral-250 hover:border-primary-200 transition-all duration-500 shadow-sm hover:shadow-2xl hover:shadow-primary-900/5 flex flex-col h-full relative"
                      >
                        <div className="relative h-56 md:h-64 overflow-hidden">
                          <img 
                            src={svc.image} 
                            alt={svc.name} 
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                            referrerPolicy="no-referrer"
                            loading="lazy"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-primary-950/80 via-primary-950/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
                          
                          {svc.isComingSoon && (
                            <div className="absolute top-4 right-4 md:top-6 md:right-6 bg-amber-500 text-white text-[8px] md:text-[10px] font-black px-3 py-1 md:px-4 md:py-1.5 rounded-full shadow-lg">
                              COMING SOON
                            </div>
                          )}

                          <div className="absolute bottom-4 left-4 right-4 md:bottom-6 md:left-6 md:right-6">
                            <p className="text-white/60 text-[8px] md:text-[10px] font-black uppercase tracking-[0.2em] mb-1">
                              {svc.type === 'multi' ? 'Core Package' : 'Focused Treatment'}
                            </p>
                            <h4 className="font-black text-white text-xl md:text-2xl tracking-tight group-hover:text-[#00A6A6] transition-colors leading-tight">{svc.name}</h4>
                          </div>
                        </div>
                        
                        <div className="p-6 md:p-8 flex flex-col flex-1">
                          <p className="text-neutral-500 text-xs md:text-sm leading-relaxed mb-6 md:mb-8 line-clamp-3 flex-1">{svc.desc}</p>
                          
                          <div className="flex items-center justify-between mt-auto pt-4 md:pt-6 border-t border-neutral-100">
                            <div className="flex flex-col">
                              {lowestPrice && !hideCardPrice ? (
                                <span className="text-[#0FB1B1] font-black text-base md:text-lg">{lowestPrice}</span>
                              ) : null}
                            </div>
                            <div className="w-10 h-10 md:w-12 md:h-12 bg-neutral-50 rounded-xl md:rounded-2xl flex items-center justify-center text-[#0F4C81] shadow-inner group-hover:bg-[#0F4C81] group-hover:text-white transition-all duration-300">
                              <ArrowRight size={18} md:size={20} />
                            </div>
                          </div>
                        </div>
                      </motion.button>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>
      </div>
      
      <AnimatePresence>
        {selected && <ServiceModal service={selected} onClose={handleModalClose} />}
      </AnimatePresence>
    </section>
  )
}
