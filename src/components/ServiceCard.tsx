import type { Service } from '../data/siteData'

type ServiceCardProps = {
  service: Service
}

export function ServiceCard({ service }: ServiceCardProps) {
  const Icon = service.icon

  return (
    <article className="service-card">
      <span className="service-icon" aria-hidden="true">
        <Icon size={20} strokeWidth={1.5} />
      </span>
      <h3 className="service-name">{service.name}</h3>
      <p className="service-description">{service.description}</p>
      <div className="service-bottom">
        <span className="service-price">{service.price}</span>
        <span className="service-duration">{service.duration}</span>
      </div>
    </article>
  )
}
