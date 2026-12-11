import { useState, type FormEvent } from 'react'
import { ArrowRight } from 'lucide-react'
import { barberOptions, serviceOptions } from '../data/siteData'

const minDate = new Date(Date.now() - new Date().getTimezoneOffset() * 60_000)
  .toISOString()
  .slice(0, 10)

export function AppointmentForm() {
  const [confirmed, setConfirmed] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!event.currentTarget.reportValidity()) return
    setConfirmed(true)
  }

  return (
    <form className="form-panel" onSubmit={handleSubmit}>
      <h2 className="form-title">Request a visit</h2>
      <p className="form-intro">
        Use fictional details or any test values. This interactive demo stays in
        your browser and does not send or save information.
      </p>

      <div className="form-grid">
        <div className="field">
          <label htmlFor="appointment-name">Name</label>
          <input
            autoComplete="name"
            id="appointment-name"
            name="name"
            placeholder="e.g. Alex Sample"
            required
          />
        </div>
        <div className="field">
          <label htmlFor="appointment-email">Email</label>
          <input
            autoComplete="email"
            id="appointment-email"
            name="email"
            placeholder="alex@example.com"
            required
            type="email"
          />
        </div>
        <div className="field">
          <label htmlFor="appointment-phone">Phone</label>
          <input
            autoComplete="tel"
            id="appointment-phone"
            name="phone"
            placeholder="Any test number"
            required
            type="tel"
          />
          <span className="field-hint">A fictional number is fine for testing.</span>
        </div>
        <div className="field">
          <label htmlFor="appointment-service">Service</label>
          <select id="appointment-service" name="service" required defaultValue="">
            <option value="" disabled>
              Choose a service
            </option>
            {serviceOptions.map((service) => (
              <option key={service}>{service}</option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="appointment-barber">Preferred barber</label>
          <select id="appointment-barber" name="barber" required defaultValue="">
            <option value="" disabled>
              Choose a barber
            </option>
            {barberOptions.map((barber) => (
              <option key={barber}>{barber}</option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="appointment-date">Preferred date</label>
          <input
            id="appointment-date"
            name="date"
            min={minDate}
            required
            type="date"
          />
        </div>
        <div className="field field--full">
          <label htmlFor="appointment-time">Preferred time</label>
          <select id="appointment-time" name="time" required defaultValue="">
            <option value="" disabled>
              Choose a time
            </option>
            {['9:00 AM', '10:30 AM', '12:00 PM', '1:30 PM', '3:00 PM', '4:30 PM'].map(
              (time) => (
                <option key={time}>{time}</option>
              ),
            )}
          </select>
        </div>
      </div>
      <button className="btn btn--gold form-submit" type="submit">
        Preview demo request <ArrowRight size={15} />
      </button>
      <p className="form-disclaimer">
        Demo only: this does not create an appointment, contact the fictional
        business, or transmit personal information.
      </p>
      {confirmed && (
        <div className="form-confirmation" role="status" aria-live="polite">
          <strong>Demo confirmation — nothing was sent or booked.</strong>
          <br />
          Your test details passed the on-page validation. No real appointment
          exists.
        </div>
      )}
    </form>
  )
}
