import { useState, type FormEvent } from 'react'
import { Reveal } from '../components/Reveal'
import { company } from '../data/company'
import { services } from '../data/services'

export function Contact() {
  const [sent, setSent] = useState(false)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = String(data.get('name') ?? '')
    const email = String(data.get('email') ?? '')
    const companyName = String(data.get('company') ?? '')
    const service = String(data.get('service') ?? '')
    const message = String(data.get('message') ?? '')
    const subject = encodeURIComponent(`Star Marketing enquiry from ${name}`)
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nCompany: ${companyName}\nService: ${service}\n\n${message}`,
    )
    window.location.href = `mailto:${company.email}?subject=${subject}&body=${body}`
    setSent(true)
  }

  return (
    <div className="page">
      <header className="page-hero container">
        <p className="eyebrow">Contact</p>
        <h1>Write to {company.owner.name}.</h1>
        <p>
          Tell Star Marketing which AI service you need, or describe the problem
          and we will recommend a starting point.
        </p>
      </header>

      <div className="container contact-grid">
        <Reveal className="contact-panel">
          <div>
            <span>Owner</span>
            <strong>{company.owner.name}</strong>
            <p>{company.owner.title}, {company.name}</p>
          </div>
          <div>
            <span>Email</span>
            <a href={`mailto:${company.email}`}>{company.email}</a>
          </div>
          <div>
            <span>Hours</span>
            <p>{company.hours}</p>
          </div>
          <div>
            <span>Working with</span>
            <p>{company.region}</p>
          </div>
        </Reveal>

        {sent ? (
          <div className="success-panel">
            <p className="eyebrow">Received</p>
            <h2>Thank you. Your message is with the studio.</h2>
            <p>
              {company.owner.name} will reply from {company.email}. If you need
              to add detail, write directly to that address.
            </p>
          </div>
        ) : (
          <form className="contact-form" onSubmit={handleSubmit}>
            <label>
              Name
              <input name="name" required autoComplete="name" />
            </label>
            <label>
              Email
              <input name="email" type="email" required autoComplete="email" />
            </label>
            <label>
              Company
              <input name="company" autoComplete="organization" />
            </label>
            <label>
              Service of interest
              <select name="service" defaultValue="">
                <option value="" disabled>
                  Select a service
                </option>
                {services.map((service) => (
                  <option key={service.id} value={service.id}>
                    {service.name}
                  </option>
                ))}
                <option value="unsure">Not sure yet</option>
              </select>
            </label>
            <label className="full">
              Project details
              <textarea
                name="message"
                required
                rows={6}
                placeholder="What should we know about the brand, market, and goal?"
              />
            </label>
            <button type="submit" className="btn btn-gold">
              Send message
            </button>
          </form>
        )}
      </div>
    </div>
  )
}
