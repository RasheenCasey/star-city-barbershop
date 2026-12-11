import { Link } from 'react-router-dom'
import { Scissors } from 'lucide-react'

const currentYear = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-brand">
          <Link className="brand" to="/" aria-label="Star City Barbershop home">
            <span className="brand-mark" aria-hidden="true">
              <Scissors size={19} strokeWidth={1.5} />
            </span>
            <span className="brand-copy">
              <strong>STAR CITY</strong>
              <span>BARBERSHOP</span>
            </span>
          </Link>
          <p className="footer-description">
            A fictional neighborhood barbershop concept, built as a portfolio
            demonstration of thoughtful design and frontend craft.
          </p>
        </div>

        <div>
          <h2 className="footer-heading">Explore</h2>
          <nav className="footer-links" aria-label="Footer navigation">
            <Link to="/services">Services & pricing</Link>
            <Link to="/barbers">Meet the barbers</Link>
            <Link to="/gallery">Gallery</Link>
            <Link to="/appointments">Appointment demo</Link>
          </nav>
        </div>

        <div className="footer-contact">
          <h2 className="footer-heading">Fictional details</h2>
          <p>Star City — a fictional setting</p>
          <a href="mailto:hello@starcity-demo.example">
            hello@starcity-demo.example
          </a>
          <p style={{ marginTop: 10 }}>Sample contact details for demonstration only.</p>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>© {currentYear} Star City Barbershop. Fictional portfolio project.</span>
        <strong>No real services, appointments, or customer data.</strong>
      </div>
    </footer>
  )
}
