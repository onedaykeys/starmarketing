import { catalog, currency, orderTotal } from './catalog.mjs'

const FLOWPOS_API = 'https://api.flowpos.co.uk/v1'

function json(res, status, body) {
  res.statusCode = status
  res.setHeader('Content-Type', 'application/json')
  res.end(JSON.stringify(body))
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = []
    let size = 0
    req.on('data', (chunk) => {
      size += chunk.length
      if (size > 20_000) {
        reject(new Error('Request too large'))
        req.destroy()
        return
      }
      chunks.push(chunk)
    })
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')))
    req.on('error', reject)
  })
}

async function flowposFetch(path, apiKey, options = {}) {
  const response = await fetch(`${FLOWPOS_API}${path}`, {
    ...options,
    headers: {
      'x-api-key': apiKey,
      'Content-Type': 'application/json',
      ...(options.headers ?? {}),
    },
  })
  const payload = await response.json().catch(() => ({}))
  return { response, payload }
}

function paymentFrom(payload) {
  return payload?.data?.payment ?? payload?.payment ?? payload?.data ?? null
}

export async function handleFlowposRequest(req, res, env) {
  const url = new URL(req.url ?? '/', 'http://localhost')
  if (!url.pathname.startsWith('/api/flowpos/')) return false

  const apiKey = env.FLOWPOS_API_KEY?.trim()
  if (!apiKey) {
    json(res, 503, {
      error: 'FlowPOS is not configured. Add FLOWPOS_API_KEY on the server.',
    })
    return true
  }

  try {
    if (req.method === 'POST' && url.pathname === '/api/flowpos/checkout') {
      const body = JSON.parse((await readBody(req)) || '{}')
      const service = catalog[body.serviceId]
      if (!service) {
        json(res, 400, { error: 'Unknown service.' })
        return true
      }

      const name = String(body.name ?? '').trim()
      const email = String(body.email ?? '').trim()
      if (!name || !email) {
        json(res, 400, { error: 'Name and email are required.' })
        return true
      }

      const { total } = orderTotal(service.price)
      const siteUrl = String(env.SITE_URL ?? '').replace(/\/$/, '')
      const checkoutBody = {
        amount: Number(total.toFixed(2)),
        currency,
        type: 'regular',
        description: `Star Marketing · ${service.name} · ${name}`,
        customer_email: email,
      }

      if (siteUrl.startsWith('https://')) {
        checkoutBody.return_url = `${siteUrl}/payment/complete`
      }

      const { response, payload } = await flowposFetch('/payments', apiKey, {
        method: 'POST',
        body: JSON.stringify(checkoutBody),
      })
      const payment = paymentFrom(payload)

      if (!response.ok || !payment?.url) {
        json(res, response.status || 502, {
          error: payload?.message || 'FlowPOS could not create the payment.',
        })
        return true
      }

      json(res, 200, {
        paymentId: payment.id,
        url: payment.url,
        amount: payment.amount ?? total,
        currency: payment.currency ?? currency,
      })
      return true
    }

    const retrieve = url.pathname.match(/^\/api\/flowpos\/payments\/(\d+)$/)
    if (req.method === 'GET' && retrieve) {
      const { response, payload } = await flowposFetch(`/payments/${retrieve[1]}`, apiKey)
      const payment = paymentFrom(payload)
      if (!response.ok || !payment) {
        json(res, response.status || 502, {
          error: payload?.message || 'Could not confirm the FlowPOS payment.',
        })
        return true
      }

      json(res, 200, {
        paymentId: payment.id,
        status: payment.status,
        amount: payment.amount,
        currency: payment.currency,
        description: payment.description,
        customerEmail: payment.customer_email,
      })
      return true
    }

    json(res, 404, { error: 'Not found.' })
    return true
  } catch (error) {
    json(res, 500, {
      error: error instanceof Error ? error.message : 'Payment request failed.',
    })
    return true
  }
}
