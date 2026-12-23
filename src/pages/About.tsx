import { Link } from 'react-router-dom'
import { Reveal } from '../components/Reveal'
import { company } from '../data/company'

export function About() {
  return (
    <div className="page">
      <header className="page-hero container">
        <p className="eyebrow">About the studio</p>
        <h1>Star Marketing is owned and led by {company.owner.name}.</h1>
        <p>
          A focused AI marketing practice for brands that want modern systems
          without handing their reputation to an unsupervised model.
        </p>
      </header>

      <section className="container about-hero-card">
        <div className="about-portrait" aria-hidden="true">
          {company.owner.initials}
        </div>
        <div>
          <p className="eyebrow">{company.owner.title}</p>
          <h2>{company.owner.name}</h2>
          <p>
            Marta founded Star Marketing to give companies a practical partner
            for AI in marketing: someone who can explain the work in plain
            language, design the service properly, and stay accountable for the
            result.
          </p>
          <p>
            Clients work directly with the owner. That keeps decisions close to
            the brief, and it keeps the standard of the work personal.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <Reveal>
            <p className="eyebrow">Point of view</p>
            <h2>Intelligent marketing still needs a human editor.</h2>
            <p className="lede">
              Star Marketing uses AI for research, production, pattern-finding,
              and operations. We do not use it as a substitute for positioning,
              taste, or responsibility. If a claim cannot be defended, it does
              not ship.
            </p>
          </Reveal>
          <Reveal delay={100} className="principle-stack light">
            <article>
              <h3>Clarity before tools</h3>
              <p>We start with the offer, the customer, and the decision the work should change.</p>
            </article>
            <article>
              <h3>Detail over theatre</h3>
              <p>Each service is scoped in writing: inclusions, process, deliverables, and timeline.</p>
            </article>
            <article>
              <h3>European working rhythm</h3>
              <p>{company.region}. Communication is direct, scheduled, and easy to follow.</p>
            </article>
          </Reveal>
        </div>
      </section>

      <section className="cta-band">
        <div className="container cta-inner">
          <div>
            <p className="eyebrow">Work with Marta</p>
            <h2>If you want a named owner on the work, start here.</h2>
          </div>
          <Link to="/contact" className="btn btn-gold">
            Contact {company.owner.name}
          </Link>
        </div>
      </section>
    </div>
  )
}
