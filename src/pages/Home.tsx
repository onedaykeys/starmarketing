import { Link } from 'react-router-dom'
import { company } from '../data/company'
import { services } from '../data/services'
import { Reveal } from '../components/Reveal'
import { StarMark } from '../components/StarMark'

const featured = services.slice(0, 6)

export function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-stars" aria-hidden="true" />
        <div className="hero-orbit" aria-hidden="true" />
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">AI marketing studio</p>
            <h1>
              Star Marketing
              <span>makes intelligent growth feel precise.</span>
            </h1>
            <p className="hero-lead">
              We design and run AI services for brands that want speed without losing
              judgement, voice, or trust. Strategy, content, search, automation, and
              customer intelligence — directed by {company.owner.name}.
            </p>
            <div className="hero-actions">
              <Link to="/services" className="btn btn-gold">
                Explore AI services
              </Link>
              <Link to="/payment" className="btn btn-ghost">
                Pay for a service
              </Link>
            </div>
          </div>
          <aside className="hero-card">
            <StarMark size={36} />
            <p className="hero-card-label">Owner</p>
            <h2>{company.owner.name}</h2>
            <p>
              Star Marketing is led personally by its owner. Every engagement starts
              with a clear commercial question, then uses AI only where it improves
              the work.
            </p>
            <Link to="/about" className="text-link">
              Read Marta’s approach
            </Link>
          </aside>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="section-head">
            <p className="eyebrow">What we do</p>
            <h2>AI services, listed and delivered in detail.</h2>
            <p>
              Twelve specialised offers. Each one has a defined scope, process,
              deliverables, and timeline — so you know exactly what you are buying.
            </p>
          </Reveal>
          <div className="service-preview-grid">
            {featured.map((service, index) => (
              <Reveal key={service.id} delay={index * 60}>
                <Link to={`/services/${service.id}`} className="service-preview">
                  <span>{service.number}</span>
                  <h3>{service.name}</h3>
                  <p>{service.short}</p>
                </Link>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <Link to="/services" className="btn btn-dark">
              See every AI service in detail
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="section section-night">
        <div className="container split">
          <Reveal>
            <p className="eyebrow">A note from the owner</p>
            <blockquote className="owner-quote">
              <p>
                AI is useful when it gives a team more time for taste, evidence, and
                customer understanding. It is expensive noise when it is asked to
                replace those things.
              </p>
              <p>
                I built Star Marketing to sit on the useful side of that line. We
                use models to research faster, produce more carefully, and see
                patterns sooner. We keep people responsible for the promise a brand
                makes.
              </p>
            </blockquote>
            <footer className="owner-sign">
              <div className="avatar">{company.owner.initials}</div>
              <div>
                <strong>{company.owner.name}</strong>
                <span>
                  {company.owner.title}, {company.name}
                </span>
              </div>
            </footer>
          </Reveal>
          <Reveal delay={120} className="principle-stack">
            {[
              {
                title: 'Judgement first',
                text: 'Tools follow the brief. The brief follows the business.',
              },
              {
                title: 'Brand-safe by design',
                text: 'Voice, claims, and review rules are written before production starts.',
              },
              {
                title: 'Measurable work',
                text: 'Every service names the deliverables and the decision it should improve.',
              },
            ].map((item) => (
              <article key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="section-head">
            <p className="eyebrow">How an engagement runs</p>
            <h2>From first conversation to a working system.</h2>
          </Reveal>
          <div className="process-grid">
            {[
              {
                num: '01',
                title: 'Brief',
                text: 'We clarify the commercial goal, audience, constraints, and what success should look like.',
              },
              {
                num: '02',
                title: 'Design',
                text: 'We choose the AI services that fit, write the workflow, and agree review rules.',
              },
              {
                num: '03',
                title: 'Build',
                text: 'Strategy, content, assistants, campaigns, or dashboards are produced and tested.',
              },
              {
                num: '04',
                title: 'Operate',
                text: 'We measure, edit, and hand over so the system keeps working after launch.',
              },
            ].map((step, index) => (
              <Reveal key={step.num} delay={index * 70} className="process-card">
                <span>{step.num}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="container cta-inner">
          <div>
            <p className="eyebrow">Next step</p>
            <h2>Tell us which AI service you need — or ask Marta to recommend a starting point.</h2>
          </div>
          <Link to="/contact" className="btn btn-gold">
            Contact Star Marketing
          </Link>
        </div>
      </section>
    </>
  )
}
