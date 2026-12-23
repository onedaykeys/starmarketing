import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Reveal } from '../components/Reveal'
import {
  categoryLabels,
  formatPrice,
  services,
  type ServiceCategory,
} from '../data/services'

const filters: Array<'all' | ServiceCategory> = [
  'all',
  'strategy',
  'content',
  'growth',
  'systems',
  'intelligence',
]

export function Services() {
  const [filter, setFilter] = useState<(typeof filters)[number]>('all')

  const visible = useMemo(() => {
    if (filter === 'all') return services
    return services.filter((service) => service.category === filter)
  }, [filter])

  return (
    <div className="page">
      <header className="page-hero container">
        <p className="eyebrow">AI services</p>
        <h1>Every service, explained in full.</h1>
        <p>
          Star Marketing offers twelve AI marketing services. Open any service for
          the overview, who it is for, what is included, the working process,
          deliverables, outcomes, and timeline.
        </p>
      </header>

      <div className="container">
        <div className="filter-bar" role="tablist" aria-label="Filter AI services">
          {filters.map((key) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={filter === key}
              className={`filter-btn${filter === key ? ' active' : ''}`}
              onClick={() => setFilter(key)}
            >
              {key === 'all' ? 'All services' : categoryLabels[key]}
            </button>
          ))}
        </div>

        <div className="service-detail-list">
          {visible.map((service, index) => (
            <Reveal key={service.id} delay={index * 40}>
              <article className="service-block">
                <div className="service-block-top">
                  <div>
                    <p className="service-kicker">
                      {service.number} · {categoryLabels[service.category]}
                    </p>
                    <h2>{service.name}</h2>
                    <p className="service-summary">{service.summary}</p>
                  </div>
                  <div className="service-meta">
                    <div>
                      <span>Timeline</span>
                      <strong>{service.timeline}</strong>
                    </div>
                    <div>
                      <span>Engagement</span>
                      <strong>{service.engagement}</strong>
                    </div>
                    <div>
                      <span>Price</span>
                      <strong>{formatPrice(service.price, service.unit)}</strong>
                    </div>
                  </div>
                </div>

                <div className="service-columns">
                  <div>
                    <h3>What this includes</h3>
                    <ul>
                      {service.includes.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3>You receive</h3>
                    <ul>
                      {service.deliverables.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="service-block-foot">
                  <p>
                    <strong>Best for:</strong> {service.audience[0]}
                  </p>
                  <div className="service-block-actions">
                    <Link to={`/services/${service.id}`} className="btn btn-dark">
                      Full service detail
                    </Link>
                    <Link to={`/payment?service=${service.id}`} className="btn btn-gold">
                      Pay now
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  )
}
