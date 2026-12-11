import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, Scissors, X } from 'lucide-react'

const links = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'Our Barbers', to: '/barbers' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact', to: '/contact' },
]

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <Link
          className="brand"
          to="/"
          aria-label="Star City Barbershop home"
          onClick={() => setMenuOpen(false)}
        >
          <span className="brand-mark" aria-hidden="true">
            <Scissors size={19} strokeWidth={1.5} />
          </span>
          <span className="brand-copy">
            <strong>STAR CITY</strong>
            <span>BARBERSHOP</span>
          </span>
        </Link>

        <button
          className="mobile-menu-button"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        <nav aria-label="Main navigation">
          <ul
            className={`nav-links${menuOpen ? ' is-open' : ''}`}
            id="primary-navigation"
          >
            {links.map(({ label, to }) => (
              <li key={to}>
                <NavLink
                  className={({ isActive }) =>
                    `nav-link${isActive ? ' is-active' : ''}`
                  }
                  to={to}
                  end={to === '/'}
                  onClick={() => setMenuOpen(false)}
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <Link className="btn btn--gold nav-cta" to="/appointments">
          Request Appointment
        </Link>
      </div>
    </header>
  )
}
