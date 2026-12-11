import { useState, type FormEvent } from 'react'
import { Mail, MapPin, Phone } from 'lucide-react'
import { usePageMeta } from '../hooks/usePageMeta'
import { PageIntro } from '../components/PageIntro'

export function ContactPage() {
  const [confirmed, setConfirmed] = useState(false)
  usePageMeta(
    'Contact',
    'View clearly labeled fictional Star City Barbershop contact details and try a non-submitting contact form demonstration.',
  )

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!event.currentTarget.reportValidity()) return
    setConfirmed(true)
  }

  return (
    <>
      <PageIntro
        eyebrow="Say hello"
        title="We'd love to hear from you."
        description="Get in touch with the fictional Star City team—or try the demo contact form. No messages are delivered."
      />
      <section className="section section--cream">
        <div className="container contact-grid">
          <div>
            <p className="eyebrow">Fictional contact details</p>
            <h2 className="section-title">A friendly hello, in theory.</h2>
            <p className="section-copy">
              The details below are clearly fictional portfolio placeholders.
              Star City Barbershop is not a real business.
            </p>
            <div className="contact-details">
              <div className="contact-detail">
                <span className="contact-detail-icon" aria-hidden="true">
                  <MapPin size={17} />
                </span>
                <div>
                  <strong>Fictional location</strong>
                  <span>Star City — an imaginary setting. No street address.</span>
                </div>
              </div>
              <div className="contact-detail">
                <span className="contact-detail-icon" aria-hidden="true">
                  <Mail size={17} />
                </span>
                <div>
                  <strong>Sample email</strong>
                  <a href="mailto:hello@starcity-demo.example">
                    hello@starcity-demo.example
                  </a>
                  <span>Reserved .example address; it does not receive messages.</span>
                </div>
              </div>
              <div className="contact-detail">
                <span className="contact-detail-icon" aria-hidden="true">
                  <Phone size={17} />
                </span>
                <div>
                  <strong>Phone</strong>
                  <span>No phone number is provided for this demo.</span>
                </div>
              </div>
            </div>
          </div>

          <form className="form-panel" onSubmit={handleSubmit}>
            <h2 className="form-title">Send a demo message</h2>
            <p className="form-intro">
              Use any sample values. Nothing is sent, saved, or delivered.
            </p>
            <div className="form-grid">
              <div className="field">
                <label htmlFor="contact-name">Name</label>
                <input
                  autoComplete="name"
                  id="contact-name"
                  name="name"
                  placeholder="e.g. Alex Sample"
                  required
                />
              </div>
              <div className="field">
                <label htmlFor="contact-email">Email</label>
                <input
                  autoComplete="email"
                  id="contact-email"
                  name="email"
                  placeholder="alex@example.com"
                  required
                  type="email"
                />
              </div>
              <div className="field field--full">
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  placeholder="Write a sample message..."
                  required
                  rows={5}
                />
              </div>
            </div>
            <button className="btn btn--gold form-submit" type="submit">
              Preview demo message
            </button>
            <p className="form-disclaimer">
              This contact form is a frontend-only demonstration and does not
              transmit information.
            </p>
            {confirmed && (
              <div className="form-confirmation" role="status" aria-live="polite">
                <strong>Demo confirmation — your message was not sent.</strong>
                <br />
                Your sample entries passed browser validation. Nothing was
                delivered or stored.
              </div>
            )}
          </form>
        </div>
      </section>
    </>
  )
}
