export const vatRate = 0.23
export const currency = 'EUR'

export const catalog = {
  'ai-marketing-strategy': { name: 'AI Marketing Strategy', price: 2400, unit: 'project' },
  'generative-brand-content': { name: 'Generative Brand Content', price: 1800, unit: 'month' },
  'ai-seo-aeo': { name: 'AI SEO & Answer Engine Optimisation', price: 2200, unit: 'month' },
  'conversational-ai': { name: 'Conversational AI Assistants', price: 3500, unit: 'project' },
  'ai-paid-media': { name: 'AI-Powered Paid Media', price: 1600, unit: 'month' },
  'marketing-automation': { name: 'Intelligent Marketing Automation', price: 2800, unit: 'project' },
  'predictive-analytics': { name: 'Predictive Analytics & Forecasting', price: 1900, unit: 'month' },
  'personalization-engines': { name: 'Real-Time Personalisation', price: 3200, unit: 'project' },
  'ai-creative-production': { name: 'AI Creative Production', price: 2600, unit: 'project' },
  'customer-intelligence': { name: 'Customer Intelligence & CRM AI', price: 1700, unit: 'project' },
  'multilingual-localization': { name: 'Multilingual AI Localisation', price: 1400, unit: 'project' },
  'ai-enablement': { name: 'AI Enablement for Marketing Teams', price: 1500, unit: 'project' },
}

export function orderTotal(price) {
  const vat = Math.round(price * vatRate)
  return { net: price, vat, total: price + vat }
}
