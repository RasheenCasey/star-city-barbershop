import { Clock3, ShieldCheck } from 'lucide-react'
import { usePageMeta } from '../hooks/usePageMeta'
import { AppointmentForm } from '../components/AppointmentForm'
import { PageIntro } from '../components/PageIntro'

export function AppointmentsPage() {
  usePageMeta(
    'Appointment Demo',
    'Try the Star City Barbershop appointment request form using fictional test values. The demo does not send information or book an appointment.',
  )

  return (
    <>
      <PageIntro
        eyebrow="Try the interaction"
        title="Request a visit."
        description="Explore a complete appointment request flow with client-side validation. This is a safe, non-submitting portfolio demo."
      />
      <section className="section section--cream">
        <div className="container">
          <div className="notice-box" role="note">
            <strong>Demo only.</strong> Please use fictional test values—no real
            personal information is needed. This form does not create
            appointments, save details, or send customer information anywhere.
          </div>
          <div className="form-layout">
            <AppointmentForm />
            <aside className="form-aside" aria-label="About this form">
              <div className="aside-card">
                <ShieldCheck className="aside-icon" size={22} />
                <h2>Your details stay here.</h2>
                <p>
                  This frontend-only form checks your entries in the browser.
                  There is no backend, data collection, or submission.
                </p>
              </div>
              <div className="aside-card">
                <Clock3 className="aside-icon" size={22} />
                <h2>Just exploring?</h2>
                <p>
                  Enter something like “Alex Sample” and
                  alex@example.com. Use any future date and a fictional phone
                  number to preview the confirmation.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  )
}
