import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  Phone, Mail, MapPin, ArrowUpRight, ArrowRight, CheckCircle2,
  Menu, X, Users, Smile, Sparkles, ShieldCheck, Baby, Activity,
  Award, Clock, HeartHandshake, Building2, Star, MessageCircle,
  Send, ChevronDown, Loader2, Facebook,
} from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

/* ----------------------------------------------------------------
   Practice content — sourced from client intake (Facebook Business
   page + provided assets). Testimonial quotes are placeholders —
   swap in verbatim Google/Facebook reviews before launch.
---------------------------------------------------------------- */
const PRACTICE = {
  name: 'Lake Forest Family Dentistry',
  doctor: 'Dr. Dennis R. Horanic, DMD',
  phone: '+1 407-328-9398',
  phoneTel: '+14073289398',
  whatsapp: 'https://wa.me/14073289398',
  email: 'angela@smileorlando.com',
  address: '5300 West State Road 46, Suite 1000, Sanford, FL 32771',
  hours: [
    { day: 'Monday', time: '8:00 AM – 5:00 PM' },
    { day: 'Tuesday', time: '8:00 AM – 5:00 PM' },
    { day: 'Wednesday', time: '8:00 AM – 5:00 PM' },
    { day: 'Thursday', time: '8:00 AM – 5:00 PM' },
    { day: 'Friday', time: '8:00 AM – 3:00 PM' },
    { day: 'Saturday', time: 'Closed' },
    { day: 'Sunday', time: 'Closed' },
  ],
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
]

const SERVICES = [
  { icon: Users, title: 'Preventive & Family Dentistry', text: 'Routine exams, cleanings, and checkups for patients of every age — from first visits to golden years.', img: '/images/490329957_1298026772330876_8210476365884959263_n.jpg' },
  { icon: Smile, title: 'Cosmetic Dentistry', text: 'Veneers, bonding, and smile makeovers designed to give you a smile you feel confident sharing.', img: '/images/490358565_1298688312264722_8037346923403811189_n.jpg' },
  { icon: Sparkles, title: 'Teeth Whitening', text: 'Professional in-office and take-home whitening to brighten your smile safely and effectively.', img: '/images/491839997_1303043181829235_6156771929863802610_n.jpg' },
  { icon: ShieldCheck, title: 'Restorative Care', text: 'Crowns, bridges, and fillings that restore strength, function, and comfort to damaged teeth.', img: '/images/492013585_1308400727960147_8248330964758111586_n.jpg' },
  { icon: Baby, title: "Children's Dentistry", text: 'Gentle, patient-friendly care that helps kids build healthy habits — and happy dental memories.', img: '/images/492065705_1309214824545404_2707767542863879840_n.jpg' },
  { icon: Activity, title: 'Root Canal Therapy', text: 'Relieve pain and save your natural tooth with comfortable, modern root canal treatment.', img: '/images/492230829_1309267157873504_3437788697730976452_n.jpg' },
  { icon: Award, title: 'Dental Implants', text: 'A permanent, natural-looking solution for missing teeth, from consultation through placement.', img: '/images/493464708_1308329417967278_732201300244090816_n.jpg' },
  { icon: Clock, title: 'Emergency Dental Care', text: 'Same-week appointments for toothaches, breaks, and other urgent dental needs.', img: '/images/531585859_1411979620935590_7068066989459225891_n.jpg' },
  { icon: Star, title: 'Smile Gallery', text: 'Before-and-after cases showcasing cosmetic improvements and patient results.', img: '/images/487858083_1288548936611993_4024332104530437029_n.jpg' },
  { icon: Award, title: 'Patient Education', text: 'Helpful resources and visuals to guide you through common procedures and care.', img: '/images/490451667_1296531232480430_8657939782139954621_n.jpg' },
]

const WHY_US = [
  { icon: HeartHandshake, title: 'Family-First Care', text: 'All ages welcome — from a child\u2019s first cleaning to a parent\u2019s next crown, under one roof.' },
  { icon: Building2, title: 'Comfortable, Modern Office', text: 'A calm, up-to-date practice designed to make every visit easier, especially for anxious patients.' },
  { icon: MapPin, title: "Sanford's Neighborhood Dentist", text: 'Proudly serving Sanford and the surrounding communities — we know our patients by name.' },
  { icon: Star, title: '100% Patient Recommended', text: 'Real Sanford families trust us with their smiles, visit after visit.' },
]

const TESTIMONIALS = [
  { quote: 'Dr. Horanic and the team make every visit easy — they explain everything and never rush you through.', name: 'Sanford, FL patient' },
  { quote: 'My kids actually look forward to their checkups here. Gentle, patient, and genuinely kind with children.', name: 'Sanford, FL patient' },
  { quote: 'Clean, modern office and a staff that remembers you by name. This is what a family dentist should feel like.', name: 'Sanford, FL patient' },
]

const FAQS = [
  { q: 'Are you accepting new patients?', a: 'Yes — Lake Forest Family Dentistry is currently welcoming new patients of all ages, from young children to grandparents.' },
  { q: 'What insurance do you accept?', a: 'We work with most major PPO insurance plans. Coverage varies by plan, so we recommend confirming your specific benefits with our office before your visit.' },
  { q: 'Do you see children?', a: 'Absolutely. We\u2019re a family practice, and gentle, age-appropriate care for kids is a core part of what we do.' },
  { q: 'What should I do if I have a dental emergency?', a: 'Call our office right away at (407) 328-9398. We hold same-week appointments for urgent issues like toothaches and broken teeth.' },
  { q: 'What are your office hours?', a: 'We\u2019re open Monday–Thursday 8:00 AM–5:00 PM and Friday 8:00 AM–3:00 PM. Closed Saturday and Sunday.' },
  { q: 'Do you offer teeth whitening or cosmetic services?', a: 'Yes — we offer professional whitening, bonding, veneers, and full smile makeovers tailored to your goals.' },
  { q: 'How often should I schedule a cleaning?', a: 'Most patients do best with a checkup and cleaning every six months, though we\u2019ll tailor a schedule to your needs.' },
]

/* ----------------------------------------------------------------
   Navbar
---------------------------------------------------------------- */
function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <nav
        className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 ${
          scrolled ? 'glass shadow-lg shadow-primary/10' : 'bg-transparent'
        } rounded-full px-4 sm:px-6 py-2.5 w-[calc(100%-2rem)] max-w-5xl`}
      >
        <div className="flex items-center justify-between gap-6">
          <a href="#home" className="flex items-center gap-2.5 group">
            <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-primary">
              <span className="h-4 w-4 rounded-full border-2 border-white/90" />
              <span className="absolute inset-0 rounded-full ring-2 ring-primary/30 group-hover:ring-primary/50 transition" />
            </span>
            <span className={`font-display font-semibold tracking-tight text-base sm:text-lg leading-tight ${scrolled ? 'text-ink' : 'text-white'} transition-colors`}>
              Lake Forest
              <span className="block text-[10px] sm:text-xs font-mono uppercase tracking-[0.18em] -mt-0.5 opacity-70">Family Dentistry</span>
            </span>
          </a>

          <div className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`text-sm font-medium tracking-tight lift-on-hover ${
                  scrolled ? 'text-ink/70 hover:text-primary-dark' : 'text-white/90 hover:text-white'
                } transition-colors`}
              >
                {link.label}
              </a>
            ))}
          </div>

          <a
            href="#contact"
            className="hidden lg:inline-flex magnetic-btn items-center gap-1.5 bg-primary text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg shadow-primary/30"
          >
            Book Appointment
            <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} />
          </a>

          <button
            onClick={() => setOpen(true)}
            className={`lg:hidden p-2 rounded-full ${scrolled ? 'text-ink' : 'text-white'}`}
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div className={`fixed inset-0 z-[60] transition-all duration-500 lg:hidden ${open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        <div className="absolute inset-0 bg-deep/90 backdrop-blur-2xl" onClick={() => setOpen(false)} />
        <div className={`absolute top-0 left-0 right-0 bg-background rounded-b-5xl px-6 pt-8 pb-12 transition-transform duration-500 ${open ? 'translate-y-0' : '-translate-y-full'}`}>
          <div className="flex items-center justify-between mb-10">
            <span className="font-display font-semibold text-xl text-ink">Lake Forest Family Dentistry</span>
            <button onClick={() => setOpen(false)} className="p-2 rounded-full bg-divider/40" aria-label="Close menu">
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setOpen(false)} className="font-display text-3xl font-semibold text-ink py-3 border-b border-divider">
                {link.label}
              </a>
            ))}
          </div>
          <a href="#contact" onClick={() => setOpen(false)} className="mt-8 magnetic-btn flex items-center justify-center gap-2 bg-primary text-white px-6 py-4 rounded-full font-semibold w-full">
            Book Appointment
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </>
  )
}

/* ----------------------------------------------------------------
   Hero
---------------------------------------------------------------- */
function Hero() {
  const heroRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-line-1', { y: 40, opacity: 0, duration: 1, delay: 0.3, ease: 'power3.out' })
      gsap.from('.hero-line-2', { y: 60, opacity: 0, duration: 1.2, delay: 0.5, ease: 'power3.out' })
      gsap.from('.hero-cta, .hero-meta', { y: 24, opacity: 0, duration: 0.8, delay: 0.8, stagger: 0.12, ease: 'power3.out' })
      gsap.from('.hero-photo', { scale: 0.94, opacity: 0, duration: 1.1, delay: 0.4, ease: 'power3.out' })
    }, heroRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="home" ref={heroRef} className="relative min-h-[100dvh] w-full overflow-hidden bg-deep">
      {/* Tree-ring signature texture */}
      <div className="absolute inset-0 tree-rings opacity-40" />
      <div className="absolute -top-40 right-[-10%] h-[36rem] w-[36rem] rounded-full bg-primary/10 blur-3xl" />
      <div className="absolute bottom-[-10%] left-[-10%] h-[28rem] w-[28rem] rounded-full bg-accent/20 blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 pt-32 pb-16 min-h-[100dvh] flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
        {/* Text column */}
        <div className="flex-1 lg:pt-8">
          <p className="hero-meta font-mono text-xs uppercase tracking-[0.25em] text-primary-light mb-6">
            Sanford, FL &middot; Family Dentistry
          </p>
          <h1 className="font-display font-semibold text-white tracking-tight leading-[1.03] text-4xl sm:text-6xl lg:text-7xl max-w-2xl">
            <span className="hero-line-1 block">A dental home</span>
            <span className="hero-line-2 block italic font-medium text-primary-light mt-1">for every generation.</span>
          </h1>
          <p className="hero-meta mt-7 max-w-lg text-white/70 text-base sm:text-lg leading-relaxed">
            General, cosmetic, and family dentistry led by {PRACTICE.doctor} &mdash;
            proudly serving Sanford and surrounding communities, for patients of all ages.
          </p>

          <div className="hero-cta mt-9 flex flex-wrap gap-3">
            <a href="#contact" className="magnetic-btn inline-flex items-center gap-2 bg-primary text-white px-6 py-3.5 rounded-full font-semibold shadow-lg shadow-primary/30">
              Book an Appointment
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a href={`tel:${PRACTICE.phoneTel}`} className="magnetic-btn inline-flex items-center gap-2 glass-dark text-white px-6 py-3.5 rounded-full font-semibold border border-white/15">
              <Phone className="h-4 w-4" /> {PRACTICE.phone}
            </a>
          </div>

          <div className="hero-meta mt-8 flex items-center gap-2">
            <div className="flex items-center gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-primary-light text-primary-light" />
              ))}
            </div>
            <span className="text-white/70 text-sm">100% recommend &middot; 10 patient reviews</span>
          </div>
        </div>

        {/* Photo column */}
        <div className="hero-photo relative flex-1 w-full max-w-md lg:max-w-lg">
          <div className="relative rounded-4xl overflow-hidden border border-white/10 shadow-2xl">
            <img
              src="/images/dr-horanic-hero.png"
              alt={`${PRACTICE.doctor} at Lake Forest Family Dentistry`}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-deep/50 via-transparent to-transparent" />
          </div>
          <div className="absolute -bottom-6 -left-6 glass rounded-3xl px-5 py-4 shadow-xl hidden sm:block">
            <p className="font-display font-semibold text-ink text-lg leading-tight">{PRACTICE.doctor}</p>
            <p className="font-mono text-[10px] uppercase tracking-widest text-muted mt-1">General &amp; Family Dentist</p>
          </div>
          <span className="ring-expand h-16 w-16 -top-4 -right-4 hidden sm:block" />
        </div>
      </div>

      <div className="absolute bottom-8 right-6 sm:right-12 hidden md:flex flex-col items-center gap-2 text-white/50 z-10">
        <span className="font-mono uppercase text-[10px] tracking-[0.3em]">Scroll</span>
        <div className="h-8 w-px bg-gradient-to-b from-white/50 to-transparent" />
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   Services
---------------------------------------------------------------- */
function Services() {
  const ref = useRef(null)
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.service-card', {
        scrollTrigger: { trigger: ref.current, start: 'top 85%', once: true },
        y: 32, opacity: 0, duration: 0.7, stagger: 0.08, ease: 'power3.out',
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section id="services" ref={ref} className="relative py-24 sm:py-32 px-6 sm:px-10 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mb-14 sm:mb-20">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-primary-dark">/ What we treat</span>
          <h2 className="font-display font-semibold text-3xl sm:text-5xl lg:text-6xl text-ink mt-4 leading-[1.05] tracking-tight">
            Complete dental care,
            <span className="block italic font-medium text-accent mt-1">for the whole family.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SERVICES.map((svc, i) => {
            const Icon = svc.icon
            return (
              <div key={i} className="service-card relative z-10 group bg-surface border border-divider rounded-3xl p-6 sm:p-7 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/10 transition-all duration-500">
                {svc.img && (
                  <div className="mb-4 rounded-2xl overflow-hidden w-full bg-white/5 aspect-[4/3]">
                    <img src={svc.img} alt={svc.title} className="w-full h-full object-cover object-center" />
                  </div>
                )}
                <div className="flex items-center gap-4 mb-3">
                  <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-colors duration-500">
                    <Icon className="h-6 w-6 text-primary-dark group-hover:text-white transition-colors duration-500" strokeWidth={2.2} />
                  </div>
                  <h3 className="font-display font-semibold text-lg text-ink leading-snug">{svc.title}</h3>
                </div>
                <p className="text-muted text-sm mt-2.5 leading-relaxed">{svc.text}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   Why Choose Us
---------------------------------------------------------------- */
function WhyUs() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setVisible(true); observer.disconnect() }
    }, { threshold: 0.15 })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="why-us" ref={ref} className="relative py-24 sm:py-32 px-6 sm:px-10 lg:px-16 overflow-hidden bg-deep text-white rounded-t-6xl">
      <div className="absolute inset-0 tree-rings opacity-10" />
      <div className="absolute -top-24 right-0 h-80 w-80 rounded-full bg-primary/15 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
          <div className="max-w-xl">
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-primary-light">/ Why families choose us</span>
            <h2 className="font-display font-semibold text-3xl sm:text-5xl lg:text-6xl mt-4 leading-[1.05] tracking-tight">
              More than a checkup.
              <span className="block italic font-medium text-primary-light">A dental home.</span>
            </h2>
          </div>
          <p className="text-white/60 text-lg leading-relaxed max-w-md">
            {PRACTICE.name} is a family dental practice with services for patients of all ages &mdash;
            proudly serving Sanford and surrounding communities.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 rounded-4xl overflow-hidden">
          {WHY_US.map((item, i) => {
            const Icon = item.icon
            return (
              <div
                key={i}
                style={{ transitionDelay: visible ? `${i * 120}ms` : '0ms' }}
                className={`bg-deep p-7 sm:p-9 transition-all duration-700 ease-out ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
              >
                <Icon className="h-6 w-6 text-primary-light mb-5" strokeWidth={2} />
                <h3 className="font-display font-semibold text-lg mb-2">{item.title}</h3>
                <p className="text-white/55 text-sm leading-relaxed">{item.text}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   Meet the Dentist — uses real practice card asset
---------------------------------------------------------------- */
function MeetDentist() {
  const ref = useRef(null)
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.meet-el', {
        scrollTrigger: { trigger: ref.current, start: 'top 85%', once: true },
        y: 30, opacity: 0, duration: 0.8, stagger: 0.12, ease: 'power3.out',
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} className="relative py-24 sm:py-32 px-6 sm:px-10 lg:px-16">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <div className="lg:col-span-5 meet-el">
          <div className="rounded-4xl overflow-hidden border border-divider shadow-xl bg-white p-3">
            <img
              src="/images/lake-forest-card.png"
              alt="Lake Forest Family Dentistry practice card"
              className="w-full h-auto rounded-3xl"
            />
          </div>
        </div>
        <div className="lg:col-span-7">
          <span className="meet-el block font-mono text-xs uppercase tracking-[0.25em] text-primary-dark">/ Meet your dentist</span>
          <h2 className="meet-el font-display font-semibold text-3xl sm:text-5xl text-ink mt-4 leading-[1.05] tracking-tight">
            {PRACTICE.doctor}
          </h2>
          <p className="meet-el text-muted text-base sm:text-lg mt-6 leading-relaxed max-w-xl">
            {PRACTICE.name} is a general, cosmetic, and family dental office led by Dr. Horanic.
            Our experienced team offers a full range of dental solutions to help you reach your
            oral health goals &mdash; we proudly serve patients from Sanford and the surrounding areas.
          </p>
          <div className="meet-el mt-8 flex flex-wrap gap-4">
            <div className="flex items-center gap-2 bg-primary/10 rounded-full px-4 py-2">
              <CheckCircle2 className="h-4 w-4 text-primary-dark" />
              <span className="text-sm font-medium text-ink">General Dentist</span>
            </div>
            <div className="flex items-center gap-2 bg-primary/10 rounded-full px-4 py-2">
              <CheckCircle2 className="h-4 w-4 text-primary-dark" />
              <span className="text-sm font-medium text-ink">Family &amp; Cosmetic Care</span>
            </div>
            <div className="flex items-center gap-2 bg-primary/10 rounded-full px-4 py-2">
              <CheckCircle2 className="h-4 w-4 text-primary-dark" />
              <span className="text-sm font-medium text-ink">All Ages Welcome</span>
            </div>
          </div>
          <a href="#contact" className="meet-el magnetic-btn mt-9 inline-flex items-center gap-2 bg-accent text-white px-6 py-3.5 rounded-full font-semibold shadow-lg shadow-accent/20">
            Schedule a Visit
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   Testimonials / Reviews
---------------------------------------------------------------- */
function Testimonials() {
  const ref = useRef(null)
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.review-card', {
        scrollTrigger: { trigger: ref.current, start: 'top 85%', once: true },
        y: 30, opacity: 0, duration: 0.7, stagger: 0.1, ease: 'power3.out',
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section id="reviews" ref={ref} className="relative py-24 sm:py-32 px-6 sm:px-10 lg:px-16 bg-primary/5">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-8 mb-14">
          <div className="max-w-xl">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-primary-dark">/ Patient reviews</span>
            <h2 className="font-display font-semibold text-3xl sm:text-5xl text-ink mt-4 leading-[1.05] tracking-tight">
              Sanford families,
              <span className="block italic font-medium text-accent">in their own words.</span>
            </h2>
          </div>
          <div className="flex items-center gap-4 bg-surface border border-divider rounded-3xl px-6 py-4 shadow-sm">
            <div>
              <div className="flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                ))}
              </div>
              <p className="font-display font-semibold text-2xl text-ink mt-1">100%</p>
              <p className="font-mono text-[10px] uppercase tracking-widest text-muted">Recommend &middot; 10 reviews</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {TESTIMONIALS.map((t, i) => (
            <div key={i} className="review-card bg-surface border border-divider rounded-3xl p-7 shadow-sm">
              <div className="flex items-center gap-0.5 mb-4">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star key={j} className="h-3.5 w-3.5 fill-primary text-primary" />
                ))}
              </div>
              {/* Placeholder testimonial — replace with verbatim Google/Facebook review before launch */}
              <p className="text-ink text-[15px] leading-relaxed italic">&ldquo;{t.quote}&rdquo;</p>
              <p className="font-mono text-[10px] uppercase tracking-widest text-muted mt-5">{t.name}</p>
            </div>
          ))}
        </div>
        <p className="text-xs text-muted mt-6 max-w-2xl">
          Sample reviews shown above pending verified quotes from Google/Facebook — swap in real
          patient testimonials before publishing.
        </p>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   Insurance
---------------------------------------------------------------- */
function Insurance() {
  return (
    <section className="relative py-16 sm:py-20 px-6 sm:px-10 lg:px-16">
      <div className="max-w-5xl mx-auto bg-deep text-white rounded-5xl px-8 sm:px-14 py-12 sm:py-16 text-center relative overflow-hidden">
        <div className="absolute inset-0 tree-rings opacity-10" />
        <div className="relative">
          <ShieldCheck className="h-8 w-8 text-primary-light mx-auto mb-5" strokeWidth={1.8} />
          <h2 className="font-display font-semibold text-2xl sm:text-4xl leading-tight tracking-tight">
            We work with most major PPO plans.
          </h2>
          <p className="text-white/60 text-sm sm:text-base mt-4 max-w-xl mx-auto leading-relaxed">
            Coverage and benefits vary by plan &mdash; please confirm your coverage with our office
            before your visit so there are no surprises.
          </p>
          <a href="#contact" className="magnetic-btn mt-7 inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-full font-semibold shadow-lg shadow-primary/30">
            Confirm Your Coverage
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   FAQ
---------------------------------------------------------------- */
function FAQItem({ q, a, open, onClick }) {
  return (
    <div className="border-b border-divider py-5">
      <button onClick={onClick} className="w-full flex items-center justify-between gap-4 text-left">
        <span className="font-display font-medium text-ink text-base sm:text-lg">{q}</span>
        <ChevronDown className={`h-5 w-5 text-primary-dark shrink-0 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
      </button>
      <div className={`grid transition-all duration-300 ease-out ${open ? 'grid-rows-[1fr] opacity-100 mt-3' : 'grid-rows-[0fr] opacity-0'}`}>
        <div className="overflow-hidden">
          <p className="text-muted text-sm sm:text-base leading-relaxed pr-8">{a}</p>
        </div>
      </div>
    </div>
  )
}

function FAQ() {
  const [openIdx, setOpenIdx] = useState(0)
  return (
    <section id="faq" className="relative py-24 sm:py-32 px-6 sm:px-10 lg:px-16">
      <div className="max-w-4xl mx-auto">
        <div className="max-w-xl mb-12">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-primary-dark">/ Good to know</span>
          <h2 className="font-display font-semibold text-3xl sm:text-5xl text-ink mt-4 leading-[1.05] tracking-tight">
            Frequently asked
            <span className="block italic font-medium text-accent">questions.</span>
          </h2>
        </div>
        <div>
          {FAQS.map((item, i) => (
            <FAQItem key={i} q={item.q} a={item.a} open={openIdx === i} onClick={() => setOpenIdx(openIdx === i ? -1 : i)} />
          ))}
        </div>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   Contact
---------------------------------------------------------------- */
function Field({ label, type = 'text', required, value, onChange, placeholder }) {
  return (
    <div>
      <label className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted mb-2 block">
        {label} {required && '*'}
      </label>
      <input
        type={type}
        required={required}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-background border border-divider rounded-2xl px-4 py-3.5 text-ink placeholder-muted/60 focus:border-primary focus:ring-4 focus:ring-primary/15 outline-none transition font-body"
      />
    </div>
  )
}

function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })
  const [status, setStatus] = useState('idle')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.phone) return
    setStatus('sending')
    setTimeout(() => setStatus('sent'), 1200)
  }

  return (
    <section id="contact" className="relative py-24 sm:py-32 px-6 sm:px-10 lg:px-16 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-5">
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-primary-dark">/ Contact</span>
            <h2 className="font-display font-semibold text-3xl sm:text-5xl text-ink mt-4 leading-[1.05] tracking-tight">
              Let&rsquo;s get you
              <span className="block italic font-medium text-accent">on the schedule.</span>
            </h2>
            <p className="text-muted text-base sm:text-lg mt-6 leading-relaxed max-w-md">
              Request an appointment below and our team will reach out to confirm a time that works for you.
            </p>

            <div className="mt-10 space-y-4">
              <a href={`tel:${PRACTICE.phoneTel}`} className="lift-on-hover flex items-center gap-4 group">
                <span className="h-12 w-12 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary transition">
                  <Phone className="h-5 w-5 text-primary-dark group-hover:text-white" />
                </span>
                <span>
                  <span className="block font-mono text-[10px] uppercase tracking-widest text-muted">Call the office</span>
                  <span className="font-display font-semibold text-ink text-lg">{PRACTICE.phone}</span>
                </span>
              </a>
              <a href={`mailto:${PRACTICE.email}`} className="lift-on-hover flex items-center gap-4 group">
                <span className="h-12 w-12 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary transition">
                  <Mail className="h-5 w-5 text-primary-dark group-hover:text-white" />
                </span>
                <span>
                  <span className="block font-mono text-[10px] uppercase tracking-widest text-muted">Email us</span>
                  <span className="font-display font-semibold text-ink text-lg">{PRACTICE.email}</span>
                </span>
              </a>
              <div className="flex items-center gap-4">
                <span className="h-12 w-12 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                  <MapPin className="h-5 w-5 text-primary-dark" />
                </span>
                <span>
                  <span className="block font-mono text-[10px] uppercase tracking-widest text-muted">Visit us</span>
                  <span className="font-display font-semibold text-ink text-lg">{PRACTICE.address}</span>
                </span>
              </div>
            </div>

            <div className="mt-10 p-5 rounded-3xl bg-primary/5 border border-primary/15">
              <p className="font-mono text-[10px] uppercase tracking-widest text-primary-dark mb-3">Office Hours</p>
              <ul className="space-y-1.5">
                {PRACTICE.hours.map((h) => (
                  <li key={h.day} className="flex items-center justify-between text-sm text-muted">
                    <span>{h.day}</span>
                    <span className={h.time === 'Closed' ? 'text-muted/60' : 'text-ink font-medium'}>{h.time}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form onSubmit={handleSubmit} className="bg-surface border border-divider rounded-5xl p-7 sm:p-10 shadow-xl shadow-primary/5">
              {status !== 'sent' ? (
                <>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <Field label="Name" required value={form.name} onChange={(v) => setForm({ ...form, name: v })} />
                    <Field label="Email" type="email" required value={form.email} onChange={(v) => setForm({ ...form, email: v })} />
                    <Field label="Phone" type="tel" required value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} />
                    <Field label="Preferred day/time" value={form.preferred || ''} onChange={(v) => setForm({ ...form, preferred: v })} placeholder="e.g. Tuesday afternoon" />
                  </div>
                  <div className="mt-5">
                    <label className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted mb-2 block">What can we help with?</label>
                    <textarea
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      rows={4}
                      placeholder="New patient exam, cleaning, tooth pain, cosmetic consult..."
                      className="w-full bg-background border border-divider rounded-2xl px-4 py-3.5 text-ink placeholder-muted/60 focus:border-primary focus:ring-4 focus:ring-primary/15 outline-none transition resize-none font-body"
                    />
                  </div>
                  <div className="mt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <p className="text-xs text-muted">We&rsquo;ll confirm your appointment by phone or email. Fields with * are required.</p>
                    <button type="submit" disabled={status === 'sending'} className="magnetic-btn inline-flex items-center gap-2 bg-primary text-white font-semibold px-7 py-3.5 rounded-full shadow-lg shadow-primary/30 disabled:opacity-50 whitespace-nowrap">
                      {status === 'sending' ? 'Sending...' : 'Request Appointment'}
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </>
              ) : (
                <div className="text-center py-12">
                  <div className="h-16 w-16 mx-auto rounded-full bg-primary/15 flex items-center justify-center mb-6">
                    <CheckCircle2 className="h-8 w-8 text-primary-dark" />
                  </div>
                  <h3 className="font-display font-semibold text-2xl text-ink mb-3">Request received</h3>
                  <p className="text-muted max-w-md mx-auto">
                    Thank you &mdash; our team will reach out shortly to confirm your appointment.
                  </p>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   Footer
---------------------------------------------------------------- */
function Footer() {
  return (
    <footer className="relative bg-deep text-white mt-4 overflow-hidden">
      <div className="absolute inset-0 tree-rings opacity-10" />
      <div className="relative px-6 sm:px-10 lg:px-16 pt-16 pb-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/10">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <span className="h-10 w-10 rounded-full bg-primary flex items-center justify-center">
                <span className="h-4 w-4 rounded-full border-2 border-white/90" />
              </span>
              <span className="font-display font-semibold text-lg">Lake Forest Family Dentistry</span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed max-w-xs">
              A family dental practice with services for patients of all ages, proudly serving
              Sanford and surrounding communities.
            </p>
            <div className="flex items-center gap-2 mt-6">
              <span className="relative h-2 w-2 rounded-full bg-emerald-400">
                <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping opacity-75" />
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/60">Now accepting new patients</span>
            </div>
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary-light mb-4">Services</p>
            <ul className="space-y-2.5">
              {SERVICES.slice(0, 5).map((s, i) => (
                <li key={i}><a href="#services" className="text-white/65 hover:text-primary-light transition text-sm">{s.title}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary-light mb-4">Practice</p>
            <ul className="space-y-2.5">
              <li><a href="#why-us" className="text-white/65 hover:text-primary-light transition text-sm">Why Choose Us</a></li>
              <li><a href="#reviews" className="text-white/65 hover:text-primary-light transition text-sm">Reviews</a></li>
              <li><a href="#faq" className="text-white/65 hover:text-primary-light transition text-sm">FAQ</a></li>
              <li><a href="#contact" className="text-white/65 hover:text-primary-light transition text-sm">Contact</a></li>
            </ul>
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary-light mb-4">Contact</p>
            <ul className="space-y-2.5">
              <li><a href={`tel:${PRACTICE.phoneTel}`} className="text-white/65 hover:text-primary-light transition text-sm">{PRACTICE.phone}</a></li>
              <li><a href={`mailto:${PRACTICE.email}`} className="text-white/65 hover:text-primary-light transition text-sm">{PRACTICE.email}</a></li>
              <li className="text-white/65 text-sm">{PRACTICE.address}</li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <span className="text-white/40 text-xs font-mono">&copy; 2026 {PRACTICE.name}. All rights reserved.</span>
          <div className="flex items-center gap-6 text-white/40 text-xs font-mono">
            <a href="#" className="hover:text-primary-light transition">Privacy Policy</a>
            <a href="#" className="hover:text-primary-light transition">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

/* ----------------------------------------------------------------
   Floating WhatsApp button
---------------------------------------------------------------- */
function WhatsAppButton() {
  return (
    <a
      href={PRACTICE.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 left-6 z-40 h-14 w-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-xl shadow-black/20 magnetic-btn"
    >
      <MessageCircle className="h-6 w-6" strokeWidth={2.2} fill="white" />
    </a>
  )
}

/* ----------------------------------------------------------------
   Chatbot — lead-capture widget wired to the practice's n8n webhook
---------------------------------------------------------------- */
const CHAT_WEBHOOK_URL = 'https://n8n.thefaisalakbar.xyz/webhook/7c52a6dd-d0ef-45c8-ad81-0fc67e616197/chat'

function ChatAvatar({ size = 'h-10 w-10' }) {
  return (
    <span className={`${size} shrink-0 rounded-full bg-primary flex items-center justify-center font-display font-semibold text-white`}>
      A
    </span>
  )
}

function LeadForm({ onSubmit }) {
  const [form, setForm] = useState({ name: '', phone: '', email: '', message: '', consent: false })
  const canSubmit = form.name && form.phone && form.email && form.consent

  return (
    <div className="flex-1 overflow-y-auto px-5 py-5">
      <p className="font-display font-semibold text-ink text-lg leading-snug">
        Tell us a bit about yourself
      </p>
      <p className="text-muted text-sm mt-1.5 leading-relaxed">
        So our team can follow up if we get disconnected, or step in for anything the assistant can&rsquo;t help with.
      </p>

      <form
        onSubmit={(e) => { e.preventDefault(); if (canSubmit) onSubmit(form) }}
        className="mt-6 space-y-4"
      >
        <div>
          <label className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted mb-1.5 block">Name *</label>
          <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full bg-background border border-divider rounded-xl px-3.5 py-2.5 text-sm text-ink outline-none focus:border-primary focus:ring-2 focus:ring-primary/15 transition" />
        </div>
        <div>
          <label className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted mb-1.5 block">Phone *</label>
          <input required type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="w-full bg-background border border-divider rounded-xl px-3.5 py-2.5 text-sm text-ink outline-none focus:border-primary focus:ring-2 focus:ring-primary/15 transition" />
        </div>
        <div>
          <label className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted mb-1.5 block">Email *</label>
          <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full bg-background border border-divider rounded-xl px-3.5 py-2.5 text-sm text-ink outline-none focus:border-primary focus:ring-2 focus:ring-primary/15 transition" />
        </div>
        <div>
          <label className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted mb-1.5 block">What can we help with?</label>
          <textarea rows={2} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}
            placeholder="New patient exam, tooth pain, insurance question..."
            className="w-full bg-background border border-divider rounded-xl px-3.5 py-2.5 text-sm text-ink outline-none focus:border-primary focus:ring-2 focus:ring-primary/15 transition resize-none" />
        </div>
        <label className="flex items-start gap-2.5 pt-1">
          <input type="checkbox" checked={form.consent} onChange={(e) => setForm({ ...form, consent: e.target.checked })}
            className="mt-0.5 h-4 w-4 rounded border-divider text-primary focus:ring-primary/30" />
          <span className="text-xs text-muted leading-relaxed">I agree to be contacted by Lake Forest Family Dentistry about my enquiry.</span>
        </label>
        <button type="submit" disabled={!canSubmit}
          className="magnetic-btn w-full inline-flex items-center justify-center gap-2 bg-primary text-white font-semibold px-5 py-3 rounded-full shadow-lg shadow-primary/30 disabled:opacity-40 disabled:cursor-not-allowed mt-2">
          Start Chat
          <ArrowRight className="h-4 w-4" />
        </button>
      </form>
    </div>
  )
}

function ChatConversation({ lead, onBack }) {
  const sessionId = useRef(`${Date.now()}-${Math.random().toString(36).slice(2)}`)
  const [messages, setMessages] = useState([
    { role: 'bot', text: `Hi ${lead.name.split(' ')[0]}! I'm Angela, the virtual front desk assistant for Lake Forest Family Dentistry. I can help with appointments, services, hours, and insurance questions. How can I help today?` },
  ])
  const [input, setInput] = useState('')
  const [sending, setSending] = useState(false)
  const endRef = useRef(null)
  const firstMessageSent = useRef(false)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, sending])

  const sendMessage = async (text) => {
    if (!text.trim() || sending) return
    setMessages((prev) => [...prev, { role: 'user', text }])
    setInput('')
    setSending(true)

    const payload = {
      chatInput: text,
      sessionId: sessionId.current,
      name: lead.name,
      phone: lead.phone,
      email: lead.email,
      initialQuestion: lead.message || '',
    }

    try {
      const res = await fetch(CHAT_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const data = await res.json().catch(() => null)
      const reply =
        (data && (data.output || data.text || data.answer || data.reply || data.message)) ||
        (typeof data === 'string' ? data : null) ||
        'Thanks for your message — our team will follow up with you shortly.'
      setMessages((prev) => [...prev, { role: 'bot', text: reply }])
    } catch (err) {
      setMessages((prev) => [...prev, { role: 'bot', text: 'Sorry, I\u2019m having trouble connecting right now. Please call us at (407) 328-9398 and our team will be glad to help.' }])
    } finally {
      setSending(false)
    }
  }

  useEffect(() => {
    if (firstMessageSent.current) return
    firstMessageSent.current = true
    if (lead.message && lead.message.trim()) {
      sendMessage(lead.message)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div className="flex-1 flex flex-col min-h-0">
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
        {messages.map((m, i) => (
          <div key={i} className={`flex items-end gap-2 ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            {m.role === 'bot' && <ChatAvatar size="h-7 w-7" />}
            <div className={`max-w-[78%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
              m.role === 'user' ? 'bg-primary text-white rounded-br-md' : 'bg-background border border-divider text-ink rounded-bl-md'
            }`}>
              {m.text}
            </div>
          </div>
        ))}
        {sending && (
          <div className="flex items-end gap-2 justify-start">
            <ChatAvatar size="h-7 w-7" />
            <div className="bg-background border border-divider rounded-2xl rounded-bl-md px-4 py-3 flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-muted/50 animate-pulse" style={{ animationDelay: '0ms' }} />
              <span className="h-1.5 w-1.5 rounded-full bg-muted/50 animate-pulse" style={{ animationDelay: '150ms' }} />
              <span className="h-1.5 w-1.5 rounded-full bg-muted/50 animate-pulse" style={{ animationDelay: '300ms' }} />
            </div>
          </div>
        )}
        <div ref={endRef} />
      </div>
      <form
        onSubmit={(e) => { e.preventDefault(); sendMessage(input) }}
        className="flex items-center gap-2 border-t border-divider px-3 py-3"
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your message..."
          className="flex-1 bg-background border border-divider rounded-full px-4 py-2.5 text-sm text-ink outline-none focus:border-primary focus:ring-2 focus:ring-primary/15 transition"
        />
        <button
          type="submit"
          disabled={sending || !input.trim()}
          aria-label="Send message"
          className="h-10 w-10 shrink-0 rounded-full bg-primary text-white flex items-center justify-center disabled:opacity-40 transition"
        >
          {sending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
        </button>
      </form>
    </div>
  )
}

function ChatWidget({ onClose }) {
  const [lead, setLead] = useState(null)
  const [menuOpen, setMenuOpen] = useState(false)

  const restart = () => { setLead(null); setMenuOpen(false) }

  return (
    <div className="fixed bottom-24 right-6 z-50 w-[calc(100vw-3rem)] max-w-[380px] h-[560px] max-h-[75vh] bg-surface rounded-4xl shadow-2xl shadow-black/20 border border-divider flex flex-col overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between gap-3 bg-deep text-white px-4 py-3.5">
        <div className="flex items-center gap-3 min-w-0">
          <div className="relative">
            <ChatAvatar />
            <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full bg-emerald-400 border-2 border-deep" />
          </div>
          <div className="min-w-0">
            <p className="font-display font-semibold text-sm leading-tight truncate">Angela</p>
            <p className="font-mono text-[10px] uppercase tracking-widest text-white/60">Front Desk Assistant &middot; Online</p>
          </div>
        </div>
        <div className="flex items-center gap-1 shrink-0 relative">
          <button onClick={() => setMenuOpen((v) => !v)} aria-label="Chat options" className="p-1.5 rounded-full hover:bg-white/10 transition">
            <Menu className="h-4 w-4" />
          </button>
          <button onClick={onClose} aria-label="Close chat" className="p-1.5 rounded-full hover:bg-white/10 transition">
            <X className="h-4 w-4" />
          </button>
          {menuOpen && (
            <div className="absolute top-9 right-0 bg-surface text-ink rounded-2xl shadow-xl border border-divider py-1.5 w-44 z-10">
              <button onClick={restart} className="w-full text-left px-4 py-2 text-sm hover:bg-background transition">Start new chat</button>
              <a href={`tel:${PRACTICE.phoneTel}`} className="block px-4 py-2 text-sm hover:bg-background transition">Call the office</a>
            </div>
          )}
        </div>
      </div>

      {!lead ? <LeadForm onSubmit={setLead} /> : <ChatConversation lead={lead} onBack={restart} />}

      <div className="px-4 py-2 border-t border-divider bg-background/60">
        <p className="text-[10px] text-muted text-center leading-relaxed">
          This assistant provides scheduling &amp; general info only and does not give medical advice.
        </p>
      </div>
    </div>
  )
}

function ChatLauncher() {
  const [open, setOpen] = useState(false)
  const [showIntro, setShowIntro] = useState(true)

  return (
    <>
      {!open && showIntro && (
        <div className="fixed bottom-24 right-6 z-40 max-w-[240px] bg-surface border border-divider rounded-2xl rounded-br-md shadow-xl px-4 py-3 flex items-start gap-2 animate-float">
          <p className="text-sm text-ink leading-snug pr-2">Hi! Ask me about our services, hours, or booking an appointment.</p>
          <button onClick={() => setShowIntro(false)} aria-label="Dismiss" className="text-muted hover:text-ink shrink-0">
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      <button
        onClick={() => { setOpen((v) => !v); setShowIntro(false) }}
        aria-label="Open chat assistant"
        className="fixed bottom-6 right-6 z-40 h-14 w-14 rounded-full bg-primary text-white flex items-center justify-center shadow-xl shadow-primary/30 magnetic-btn ring-pulse"
      >
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </button>

      {open && <ChatWidget onClose={() => setOpen(false)} />}
    </>
  )
}

/* ----------------------------------------------------------------
   App
---------------------------------------------------------------- */
export default function App() {
  useEffect(() => {
    const t1 = setTimeout(() => ScrollTrigger.refresh(), 200)
    const t2 = setTimeout(() => ScrollTrigger.refresh(), 1000)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [])

  return (
    <div className="relative">
      <div className="noise-overlay" />
      <Navbar />
      <main>
        <Hero />
        <Services />
        <WhyUs />
        <MeetDentist />
        <Testimonials />
        <Insurance />
        <FAQ />
        <ContactForm />
      </main>
      <Footer />
      <WhatsAppButton />
      <ChatLauncher />
    </div>
  )
}
