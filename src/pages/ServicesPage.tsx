import { usePageMeta } from '../hooks/usePageMeta'
import { services } from '../data/siteData'
import { CallToAction } from '../components/CallToAction'
import { PageIntro } from '../components/PageIntro'
import { ServiceCard } from '../components/ServiceCard'

export function ServicesPage() {
  usePageMeta(
    'Services & Pricing',
    'Explore fictional demonstration haircut and grooming services with sample pricing for the Star City Barbershop portfolio project.',
  )

  return (
    <>
      <PageIntro
        eyebrow="The service menu"
        title="A little care goes a long way."
        description="Our fictional service menu is designed to make the good stuff simple. Pricing and service details are demonstration content only."
      />
      <section className="section section--cream">
        <div className="container">
          <div className="notice-box" role="note">
            All listed services and prices are fictional, provided to demonstrate
            a sample barbershop website. This is not a real business.
          </div>
          <div className="service-grid">
            {services.map((service) => (
              <ServiceCard key={service.name} service={service} />
            ))}
          </div>
        </div>
      </section>
      <CallToAction
        title="The finishing touch is yours."
        description="Explore a sample appointment request, built to demonstrate form validation without creating a real booking."
      />
    </>
  )
}
