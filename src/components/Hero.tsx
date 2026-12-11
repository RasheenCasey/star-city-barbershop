import { ArrowDown, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export function Hero() {
  return (
    <section className="hero" aria-labelledby="home-hero-title">
      <div className="hero-content">
        <p className="eyebrow">A little more than a haircut</p>
        <h1 className="hero-title" id="home-hero-title">
          Classic Cuts.{' '}
          <span>Modern Style.</span>
        </h1>
        <p className="hero-copy">
          Premium grooming experiences designed around your personal style.
          Thoughtful craft, a relaxed chair, and a finish that feels like you.
        </p>
        <div className="hero-actions">
          <Link className="btn btn--gold" to="/services">
            Explore Services <ArrowRight size={15} />
          </Link>
          <Link className="btn btn--outline" to="/appointments">
            Request Appointment
          </Link>
        </div>
        <div className="hero-meta">
          <span aria-hidden="true" />
          Made for your next great day
          <ArrowDown size={13} aria-hidden="true" />
        </div>
      </div>
    </section>
  )
}
