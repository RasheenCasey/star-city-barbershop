import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

type CallToActionProps = {
  eyebrow?: string
  title: string
  description: string
}

export function CallToAction({
  eyebrow = 'Your chair is waiting',
  title,
  description,
}: CallToActionProps) {
  return (
    <section className="cta-section">
      <div className="container cta-inner">
        <div className="cta-copy">
          <p className="eyebrow">{eyebrow}</p>
          <h2 className="section-title">{title}</h2>
          <p>{description}</p>
        </div>
        <Link className="btn btn--gold" to="/appointments">
          Try the demo form <ArrowRight size={15} />
        </Link>
      </div>
    </section>
  )
}
