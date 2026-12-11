import { usePageMeta } from '../hooks/usePageMeta'
import { barbers } from '../data/siteData'
import { BarberCard } from '../components/BarberCard'
import { CallToAction } from '../components/CallToAction'
import { PageIntro } from '../components/PageIntro'

export function BarbersPage() {
  usePageMeta(
    'Our Barbers',
    'Meet three fictional barber profiles created for the Star City Barbershop portfolio demonstration.',
  )

  return (
    <>
      <PageIntro
        eyebrow="Good people, good hands"
        title="Meet the barbers."
        description="A fictional team with distinct specialties and a shared respect for the craft. These profiles are placeholders for portfolio demonstration only."
      />
      <section className="section section--cream">
        <div className="container">
          <div className="notice-box" role="note">
            Fictional profiles: the names, portraits, biographies, and specialties
            shown here are illustrative placeholders, not real barbers.
          </div>
          <div className="barber-grid">
            {barbers.map((barber, index) => (
              <BarberCard key={barber.name} barber={barber} index={index} />
            ))}
          </div>
        </div>
      </section>
      <CallToAction
        eyebrow="Find your style"
        title="The right cut starts with a conversation."
        description="Try the sample appointment request. No real booking is created and no personal information is sent."
      />
    </>
  )
}
