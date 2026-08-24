'use client'

import { useState } from 'react'
import { ArrowUpRight, ChevronDown, ChevronLeft, ChevronRight, Clock3, Camera, Menu, MapPin, MessageCircle, Minus, Plus, Sparkles, Star, X } from 'lucide-react'

const services = [
  { name: 'Signature Cut', detail: 'Consultation, cut & finish', price: '₹2,200', time: '60 min' },
  { name: 'Luminous Colour', detail: 'Bespoke colour & gloss', price: '₹6,500', time: '150 min' },
  { name: 'The Élise Blowout', detail: 'Polished, effortless volume', price: '₹1,500', time: '45 min' },
  { name: 'Restorative Ritual', detail: 'Repair, nourish & reset', price: '₹3,200', time: '75 min' },
]

const team = [
  { name: 'Elise Sharma', role: 'Founder & Creative Director', image: 'https://images.unsplash.com/photo-1595152772835-219674b2a8a6?auto=format&fit=crop&w=700&q=85' },
  { name: 'Maya Kapoor', role: 'Colourist', image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=700&q=85' },
  { name: 'Arjun Mehta', role: 'Stylist', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=700&q=85' },
]

const testimonials = [
  { quote: 'The kind of place where you leave feeling like the best version of yourself. Every detail is considered.', name: 'Ananya R.', meta: 'Google review' },
  { quote: 'A beautiful, calming experience from start to finish. My colour has never looked this luminous.', name: 'Rhea M.', meta: 'Google review' },
  { quote: 'The team listened, understood, and created something that feels completely like me.', name: 'Nidhi K.', meta: 'Google review' },
]

export default function Page() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [serviceOpen, setServiceOpen] = useState<string | null>(null)
  const [testimonial, setTestimonial] = useState(0)
  const [submitted, setSubmitted] = useState(false)

  const nextTestimonial = () => setTestimonial((current) => (current + 1) % testimonials.length)
  const previousTestimonial = () => setTestimonial((current) => (current - 1 + testimonials.length) % testimonials.length)

  return (
    <main className="site-shell">
      <nav className="nav-wrap" aria-label="Main navigation">
        <a href="#top" className="brand">Maison <span>Élise</span></a>
        <div className={`nav-links ${menuOpen ? 'is-open' : ''}`}>
          <a href="#about" onClick={() => setMenuOpen(false)}>Our story</a>
          <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
          <a href="#team" onClick={() => setMenuOpen(false)}>The team</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
        </div>
        <a href="#contact" className="nav-cta">Book an appointment <ArrowUpRight size={16} /></a>
        <button className="mobile-menu" aria-label="Toggle menu" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
      </nav>

      <section className="hero section-pad" id="top">
        <div className="hero-copy fade-up">
          <p className="eyebrow"><Sparkles size={14} /> A modern beauty ritual</p>
          <h1>Beauty, <em>reimagined.</em></h1>
          <p className="hero-lede">A considered salon experience for hair, skin, and the art of feeling like yourself.</p>
          <div className="hero-actions"><a href="#contact" className="button button-dark">Discover your ritual <ArrowUpRight size={16} /></a><a href="#services" className="text-link">Explore services <span>↓</span></a></div>
        </div>
        <div className="hero-visual fade-in"><div className="hero-image"><img src="/images/salon-hero.png" alt="Warm, sunlit Maison Élise salon interior" /></div><div className="hero-note">Mumbai<br /><span>Since 2018</span></div><div className="hero-stamp">Est.<br /><strong>É</strong><br />2018</div></div>
      </section>

      <section className="marquee" aria-label="Salon specialties"><div>HAIR <i>✦</i> SKIN <i>✦</i> SELF <i>✦</i> RITUAL <i>✦</i> HAIR <i>✦</i> SKIN <i>✦</i> SELF <i>✦</i></div></section>

      <section className="intro section-pad" id="about"><div className="section-kicker">01 / Our philosophy</div><div className="intro-content"><h2>More than a salon.<br /><em>A softer way to</em><br />show up in the world.</h2><div className="intro-body"><p>Maison Élise is a space for transformation that feels like you. We believe beauty is not about becoming someone else — it is about returning to yourself, with a little more glow.</p><a href="#team" className="circle-link" aria-label="Learn more about our story">Learn<br />more <ArrowUpRight size={18} /></a></div></div></section>

      <section className="services section-pad" id="services"><div className="section-heading"><div><div className="section-kicker">02 / The menu</div><h2>Signature <em>rituals</em></h2></div><p>Thoughtful services. Beautiful results.<br />Always tailored to you.</p></div><div className="service-list">{services.map((service, index) => <div className="service-row" key={service.name}><button className="service-button" onClick={() => setServiceOpen(serviceOpen === service.name ? null : service.name)} aria-expanded={serviceOpen === service.name}><span className="service-number">0{index + 1}</span><span className="service-name">{service.name}</span><span className="service-detail">{service.detail}</span><span className="service-price">{service.price}</span>{serviceOpen === service.name ? <Minus size={18} /> : <Plus size={18} />}</button>{serviceOpen === service.name && <div className="service-expanded"><span><Clock3 size={15} /> {service.time}</span><p>Begin with a consultation, leave with a look that moves with you. We recommend arriving with your hair as you usually wear it.</p><a href="#contact">Reserve this ritual <ArrowUpRight size={15} /></a></div>}</div>)}</div><a href="#contact" className="button button-outline">View all services <ArrowUpRight size={16} /></a></section>

      <section className="gallery section-pad"><div className="gallery-image"><img src="/images/salon-gallery.png" alt="Maison Élise beauty and salon details" /><div className="gallery-caption">The Maison Élise feeling — <em>quietly unforgettable.</em></div></div><div className="gallery-side"><div className="section-kicker">03 / Inside the Maison</div><p>Come for the transformation. Stay for the feeling.</p><div className="gallery-index">01 <span>/</span> 03</div></div></section>

      <section className="team section-pad" id="team"><div className="section-heading"><div><div className="section-kicker">04 / The people</div><h2>Meet the <em>Maison</em></h2></div><p>Good hair days are a team sport.<br />Meet the hands behind the magic.</p></div><div className="team-grid">{team.map((person) => <article className="team-card" key={person.name}><div className="team-photo"><img src={person.image} alt={person.name} /></div><h3>{person.name}</h3><p>{person.role}</p></article>)}</div></section>

      <section className="testimonial"><div className="quote-mark">“</div><div className="testimonial-inner"><div className="stars" aria-label="5 stars">{[1,2,3,4,5].map((star) => <Star key={star} size={16} fill="currentColor" />)}</div><blockquote>{testimonials[testimonial].quote}</blockquote><p className="testimonial-name">{testimonials[testimonial].name} <span>— {testimonials[testimonial].meta}</span></p><div className="slider-controls"><button onClick={previousTestimonial} aria-label="Previous testimonial"><ChevronLeft /></button><span>0{testimonial + 1} <i>/</i> 03</span><button onClick={nextTestimonial} aria-label="Next testimonial"><ChevronRight /></button></div></div></section>

      <section className="contact section-pad" id="contact"><div className="contact-copy"><div className="section-kicker">05 / Come say hello</div><h2>Your next<br /><em>favourite</em> place.</h2><p>Ready for a little more you? Leave us a note and our team will be in touch.</p><div className="contact-details"><p><MapPin size={17} /> 14 A, Pali Hill, Bandra West<br /><span>Mumbai, Maharashtra 400050</span></p><p><Clock3 size={17} /> Tue–Sun, 10am–8pm</p></div></div><form className="contact-form" onSubmit={(event) => { event.preventDefault(); setSubmitted(true) }}>{submitted ? <div className="form-success"><Sparkles size={28} /><h3>We&apos;ll be in touch.</h3><p>Thank you for reaching out to Maison Élise.</p></div> : <><label>Your name<input required name="name" placeholder="How should we call you?" /></label><label>Email address<input required type="email" name="email" placeholder="you@example.com" /></label><label>What are you dreaming of?<textarea required name="message" placeholder="Tell us a little about what brings you in..." rows={3} /></label><button type="submit" className="button button-dark">Send enquiry <ArrowUpRight size={16} /></button></>}</form></section>

      <section className="map-placeholder" aria-label="Google Map showing Maison Élise location"><iframe title="Maison Élise location on Google Maps" src="https://www.google.com/maps?q=14%20A%2C%20Pali%20Hill%2C%20Bandra%20West%2C%20Mumbai%2C%20Maharashtra%20400050&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen /></section>

      <footer className="footer"><div className="footer-top"><a href="#top" className="brand">Maison <span>Élise</span></a><p>Beauty, reimagined.<br />Mumbai, India.</p><a className="social" href="#top" aria-label="Instagram"><Camera /></a></div><div className="footer-bottom"><span>© 2026 Maison Élise</span><div><a href="#top">Privacy</a><a href="#top">Instagram</a><a href="#contact">WhatsApp</a></div><span>Made with intention</span></div></footer>
      <a className="whatsapp" href="https://wa.me/919876543210" target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"><MessageCircle size={20} /> <span>Let&apos;s chat</span></a>
    </main>
  )
}
