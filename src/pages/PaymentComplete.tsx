import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { company } from '../data/company'

type PaymentStatus = {
  paymentId: number
  status: string
  amount: number
  currency: string
  description?: string
}

export function PaymentComplete() {
  const [params] = useSearchParams()
  const paymentId = params.get('paymentId')
  const [payment, setPayment] = useState<PaymentStatus | null>(null)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!paymentId) return

    let cancelled = false
    fetch(`/api/flowpos/payments/${paymentId}`)
      .then(async (response) => {
        const payload = (await response.json()) as PaymentStatus & { error?: string }
        if (!response.ok) {
          throw new Error(payload.error || 'Could not confirm the payment.')
        }
        if (!cancelled) setPayment(payload)
      })
      .catch((fetchError: unknown) => {
        if (!cancelled) {
          setError(
            fetchError instanceof Error
              ? fetchError.message
              : 'Could not confirm the payment.',
          )
        }
      })

    return () => {
      cancelled = true
    }
  }, [paymentId])

  const paid = payment?.status === 'paid' || payment?.status === 'authorised'

  return (
    <div className="page">
      <div className="container payment-success">
        <p className="eyebrow">FlowPOS</p>
        {!paymentId ? (
          <>
            <h1>We could not confirm this payment yet.</h1>
            <p>No FlowPOS payment reference was returned.</p>
          </>
        ) : error ? (
          <>
            <h1>We could not confirm this payment yet.</h1>
            <p>{error}</p>
          </>
        ) : !payment ? (
          <>
            <h1>Confirming your FlowPOS payment…</h1>
            <p>Please wait while the studio checks the payment status.</p>
          </>
        ) : paid ? (
          <>
            <h1>Thank you. Payment {payment.paymentId} is confirmed.</h1>
            <p>
              FlowPOS has marked this payment as {payment.status}.{' '}
              {company.owner.name} will follow up from {company.email}.
            </p>
          </>
        ) : (
          <>
            <h1>Payment {payment.paymentId} is {payment.status}.</h1>
            <p>
              If you have just paid, wait a moment and refresh this page. For
              help, write to {company.email}.
            </p>
          </>
        )}
        <div className="payment-success-actions">
          <Link to="/services" className="btn btn-gold">
            Back to services
          </Link>
          <Link to="/contact" className="btn btn-dark">
            Contact the studio
          </Link>
        </div>
      </div>
    </div>
  )
}
