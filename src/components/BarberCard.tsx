import { BadgeCheck } from 'lucide-react'
import type { Barber } from '../data/siteData'

type BarberCardProps = {
  barber: Barber
  index: number
}

export function BarberCard({ barber, index }: BarberCardProps) {
  return (
    <article className="barber-card">
      <div className="barber-image-wrap">
        <img
          className="barber-image"
          src={barber.image}
          alt={barber.imageAlt}
          loading="lazy"
        />
        <span className="barber-number" aria-hidden="true">
          0{index + 1}
        </span>
      </div>
      <div className="barber-info">
        <h3 className="barber-name">{barber.name}</h3>
        <span className="barber-specialty">{barber.specialty}</span>
        <p className="barber-bio">{barber.bio}</p>
        <span className="fictional-label">
          <BadgeCheck size={12} aria-hidden="true" /> Fictional profile
        </span>
      </div>
    </article>
  )
}
