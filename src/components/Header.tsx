import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { StarMark } from './StarMark'

export function Header() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <header className="nav">
      <div className="nav-inner">
        <Link to="/" className="brand" onClick={close}>
          <StarMark size={22} />
          <span>
            Star <em>Marketing</em>
          </span>
        </Link>

        <ul className={`nav-links${open ? ' open' : ''}`}>
          <li>
            <NavLink to="/" end onClick={close}>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/services" onClick={close}>
              AI Services
            </NavLink>
          </li>
          <li>
            <NavLink to="/about" onClick={close}>
              About
            </NavLink>
          </li>
          <li>
            <NavLink to="/contact" onClick={close}>
              Contact
            </NavLink>
          </li>
          <li>
            <NavLink to="/payment" onClick={close}>
              Payment
            </NavLink>
          </li>
        </ul>

        <div className="nav-actions">
          <Link to="/payment" className="btn btn-gold nav-cta" onClick={close}>
            Pay for a service
          </Link>
          <button
            type="button"
            className="nav-toggle"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            <span />
          </button>
        </div>
      </div>
    </header>
  )
}
