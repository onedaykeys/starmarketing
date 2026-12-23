import { Link } from 'react-router-dom'
import { company } from '../data/company'
import { services } from '../data/services'
import { StarMark } from './StarMark'

const year = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="footer">
      <div className="container-wide footer-grid">
        <div>
          <Link to="/" className="brand footer-brand">
            <StarMark size={22} />
            <span>
              Star <em>Marketing</em>
            </span>
          </Link>
          <p className="footer-tag">{company.tagline}</p>
          <p className="footer-owner">
            Owner: <strong>{company.owner.name}</strong>
          </p>
        </div>

        <div>
          <h4>AI services</h4>
          <ul>
            {services.slice(0, 6).map((service) => (
              <li key={service.id}>
                <Link to={`/services/${service.id}`}>{service.name}</Link>
              </li>
            ))}
            <li>
              <Link to="/services">View all services</Link>
            </li>
          </ul>
        </div>

        <div>
          <h4>Studio</h4>
          <ul>
            <li>
              <Link to="/about">About {company.owner.name}</Link>
            </li>
            <li>
              <Link to="/contact">Contact</Link>
            </li>
            <li>
              <Link to="/payment">Payment</Link>
            </li>
            <li>
              <a href={`mailto:${company.email}`}>{company.email}</a>
            </li>
            <li>{company.region}</li>
          </ul>
        </div>
      </div>
      <div className="container-wide footer-bottom">
        <span>
          © {year} {company.legalName}
        </span>
        <span>
          {company.owner.title}: {company.owner.name}
        </span>
      </div>
    </footer>
  )
}
