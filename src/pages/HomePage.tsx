import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { usePageMeta } from '../hooks/usePageMeta'
import { services, barbers, galleryImages } from '../data/siteData'
import { BarberCard } from '../components/BarberCard'
import { CallToAction } from '../components/CallToAction'
import { GalleryGrid } from '../components/GalleryGrid'
import { Hero } from '../components/Hero'
import { ServiceCard } from '../components/ServiceCard'

export function HomePage() {
  usePageMeta(
    'Classic Cuts. Modern Style.',
    'Discover a fictional barbershop portfolio concept with premium grooming services, fictional barbers, a gallery, and demo-only appointment requests.',
  )

  return (
    <>
      <Hero />

      <section className="section section--cream">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">Good work, no shortcuts</p>
            <h2 className="section-title">A cut above the everyday.</h2>
            <p className="section-copy">
              A considered service menu built around the rituals that make you
              feel your best. All prices are fictional demonstration pricing.
            </p>
          </div>
          <div className="service-grid">
            {services.map((service) => (
              <ServiceCard key={service.name} service={service} />
            ))}
          </div>
          <p style={{ marginTop: 26 }}>
            <Link className="text-link" to="/services">
              View all services <ArrowRight size={14} />
            </Link>
          </p>
        </div>
      </section>

      <section className="section section--white">
        <div className="container about-grid">
          <div className="about-image-wrap">
            <img
              className="about-image"
              src="https://images.unsplash.com/photo-1512690459411-b9245aed614b?auto=format&fit=crop&w=1100&q=85"
              alt="Warmly lit barbershop interior with vintage barber chairs"
              loading="lazy"
            />
            <span className="about-image-frame" aria-hidden="true" />
            <span className="about-stamp">
              <strong>SC</strong>
              <span>Fictional by design</span>
            </span>
          </div>
          <div>
            <p className="eyebrow">The Star City story</p>
            <h2 className="section-title">A good cut is a feeling.</h2>
            <p className="about-copy">
              Star City is a fictional neighborhood shop imagined for this
              portfolio project. It brings the comfort of a classic barbershop
              together with a fresh, personal approach to grooming.
            </p>
            <p className="about-copy">
              Every detail—from the warm welcome to the last look in the
              mirror—is here to show what a considered digital experience can
              feel like. No real shop or services are represented.
            </p>
            <p className="about-signoff">Made with care, for the craft.</p>
          </div>
        </div>
      </section>

      <section className="section section--cream">
        <div className="container">
          <div className="section-heading section-heading--center">
            <p className="eyebrow">The people behind the chair</p>
            <h2 className="section-title">Meet your fictional barbers.</h2>
            <p className="section-copy" style={{ marginInline: 'auto' }}>
              Three made-up personalities, one shared love for the details.
              Their profiles are fictional portfolio placeholders.
            </p>
          </div>
          <div className="barber-grid">
            {barbers.map((barber, index) => (
              <BarberCard key={barber.name} barber={barber} index={index} />
            ))}
          </div>
          <p style={{ marginTop: 28, textAlign: 'center' }}>
            <Link className="text-link" to="/barbers">
              Get to know the team <ArrowRight size={14} />
            </Link>
          </p>
        </div>
      </section>

      <section className="section section--white">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">A few moments in the chair</p>
            <h2 className="section-title">Craft, from every angle.</h2>
            <p className="section-copy">
              A visual moodboard of cuts, craft, and the kind of space we
              imagined for Star City.
            </p>
          </div>
          <GalleryGrid images={galleryImages} showFilters={false} limit={4} />
          <p style={{ marginTop: 28 }}>
            <Link className="text-link" to="/gallery">
              Explore the gallery <ArrowRight size={14} />
            </Link>
          </p>
        </div>
      </section>

      <CallToAction
        title="Make time for a little you-time."
        description="Try the interactive appointment form using any fictional details. It is a portfolio demo—not a real booking."
      />
    </>
  )
}
