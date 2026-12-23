import { Link, Navigate, useParams } from 'react-router-dom'
import { Reveal } from '../components/Reveal'
import { company } from '../data/company'
import { categoryLabels, formatPrice, getService, services } from '../data/services'

export function ServiceDetail() {
  const { id } = useParams()
  const service = id ? getService(id) : undefined

  if (!service) {
    return <Navigate to="/services" replace />
  }

  const related = services
    .filter((item) => item.category === service.category && item.id !== service.id)
    .slice(0, 3)

  return (
    <div className="page">
      <header className="page-hero container">
        <p className="eyebrow">
          {service.number} · {categoryLabels[service.category]}
        </p>
        <h1>{service.name}</h1>
        <p>{service.summary}</p>
        <div className="detail-meta">
          <div>
            <span>Timeline</span>
            <strong>{service.timeline}</strong>
          </div>
          <div>
            <span>Engagement</span>
            <strong>{service.engagement}</strong>
          </div>
          <div>
            <span>Led by</span>
            <strong>{company.owner.name}</strong>
          </div>
          <div>
            <span>Price</span>
            <strong>{formatPrice(service.price, service.unit)}</strong>
          </div>
        </div>
      </header>

      <div className="container detail-layout">
        <div className="detail-main">
          <Reveal>
            <section className="detail-section">
              <h2>Overview</h2>
              {service.overview.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </section>
          </Reveal>

          <Reveal>
            <section className="detail-section">
              <h2>Who this is for</h2>
              <ul className="plain-list">
                {service.audience.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          </Reveal>

          <Reveal>
            <section className="detail-section">
              <h2>What is included</h2>
              <ul className="plain-list">
                {service.includes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          </Reveal>

          <Reveal>
            <section className="detail-section">
              <h2>How we work</h2>
              <div className="mini-process">
                {service.process.map((step, index) => (
                  <article key={step.title}>
                    <span>{String(index + 1).padStart(2, '0')}</span>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </article>
                ))}
              </div>
            </section>
          </Reveal>

          <Reveal>
            <section className="detail-section two-col">
              <div>
                <h2>Deliverables</h2>
                <ul className="plain-list">
                  {service.deliverables.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h2>Outcomes</h2>
                <ul className="plain-list">
                  {service.outcomes.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </section>
          </Reveal>
        </div>

        <aside className="detail-aside">
          <div className="aside-card">
            <p className="eyebrow">Start this service</p>
            <h2>Discuss {service.name} with {company.owner.name}.</h2>
            <p>
              Share your current situation and we will confirm scope, timeline,
              and whether this is the right first step.
            </p>
            <Link to={`/payment?service=${service.id}`} className="btn btn-gold">
              Pay {formatPrice(service.price, service.unit)}
            </Link>
            <Link to="/contact" className="text-link">
              Ask a question first
            </Link>
            <Link to="/services" className="text-link">
              Back to all AI services
            </Link>
          </div>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="section">
          <div className="container">
            <h2 className="related-title">Related services</h2>
            <div className="service-preview-grid">
              {related.map((item) => (
                <Link key={item.id} to={`/services/${item.id}`} className="service-preview">
                  <span>{item.number}</span>
                  <h3>{item.name}</h3>
                  <p>{item.short}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
