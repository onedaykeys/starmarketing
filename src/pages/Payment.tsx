import { useMemo, useState, type FormEvent } from 'react'
import { useSearchParams } from 'react-router-dom'
import { company } from '../data/company'
import { formatPrice, getService, services } from '../data/services'

export function Payment() {
  const [params, setParams] = useSearchParams()
  const initialId = params.get('service') ?? services[0].id
  const [serviceId, setServiceId] = useState(
    getService(initialId) ? initialId : services[0].id,
  )
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const service = getService(serviceId) ?? services[0]
  const vat = Math.round(service.price * company.vatRate)
  const total = service.price + vat

  const summary = useMemo(
    () => ({
      net: formatPrice(service.price, service.unit),
      vat: formatPrice(vat),
      total: formatPrice(total, service.unit),
    }),
    [service, vat, total],
  )

  const selectService = (id: string) => {
    setServiceId(id)
    setParams({ service: id })
    setError('')
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')
    setSubmitting(true)

    const data = new FormData(event.currentTarget)

    try {
      const response = await fetch('/api/flowpos/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          serviceId,
          name: String(data.get('name') ?? ''),
          email: String(data.get('email') ?? ''),
          company: String(data.get('company') ?? ''),
          vatId: String(data.get('vatId') ?? ''),
          country: String(data.get('country') ?? ''),
        }),
      })
      const payload = (await response.json()) as { url?: string; error?: string }
      if (!response.ok || !payload.url) {
        throw new Error(payload.error || 'FlowPOS could not start the payment.')
      }
      window.location.href = payload.url
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : 'FlowPOS could not start the payment.',
      )
      setSubmitting(false)
    }
  }

  return (
    <div className="page">
      <header className="page-hero container">
        <p className="eyebrow">Payment</p>
        <h1>Pay for a Star Marketing service.</h1>
        <p>
          Choose the AI service, confirm the amount, and continue to FlowPOS to
          complete payment. {company.owner.name} confirms every order from{' '}
          {company.email}.
        </p>
      </header>

      <div className="container payment-layout">
        <form className="payment-form" onSubmit={handleSubmit}>
          <label>
            Service
            <select
              name="service"
              value={serviceId}
              onChange={(event) => selectService(event.target.value)}
            >
              {services.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name} · {formatPrice(item.price, item.unit)}
                </option>
              ))}
            </select>
          </label>

          <div className="payment-fields">
            <label>
              Full name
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
              VAT ID
              <input name="vatId" placeholder="Optional" />
            </label>
            <label className="full">
              Country
              <input name="country" required autoComplete="country-name" />
            </label>
          </div>

          <div className="transfer-note">
            <h2>Processed by FlowPOS</h2>
            <p>
              Card and other payment methods are collected on the FlowPOS hosted
              payment page. Star Marketing does not store card details.
            </p>
          </div>

          {error && <p className="form-error">{error}</p>}

          <button type="submit" className="btn btn-gold" disabled={submitting}>
            {submitting ? 'Opening FlowPOS…' : `Pay ${summary.total} with FlowPOS`}
          </button>
          <p className="payment-fineprint">
            You will be redirected to FlowPOS to finish payment. A receipt can be
            sent to your email, and the studio confirms the order from{' '}
            {company.email}.
          </p>
        </form>

        <aside className="payment-summary">
          <p className="eyebrow">Order summary</p>
          <h2>{service.name}</h2>
          <p>{service.summary}</p>
          <dl>
            <div>
              <dt>Engagement</dt>
              <dd>{service.engagement}</dd>
            </div>
            <div>
              <dt>Timeline</dt>
              <dd>{service.timeline}</dd>
            </div>
            <div>
              <dt>Service</dt>
              <dd>{summary.net}</dd>
            </div>
            <div>
              <dt>VAT 23%</dt>
              <dd>{summary.vat}</dd>
            </div>
            <div className="payment-total">
              <dt>Total</dt>
              <dd>{summary.total}</dd>
            </div>
          </dl>
          <p className="payment-owner">
            Payments processed by FlowPOS
            <br />
            Owner: {company.owner.name}
            <br />
            {company.email}
          </p>
        </aside>
      </div>
    </div>
  )
}
