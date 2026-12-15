import { renderToString } from 'react-dom/server'
import App from './App'
export { business, structuredData, collections, materials, faqs, seoKeywords, fullAddress, hoursSummary, formatPhone } from './business'

export function render() {
  return renderToString(<App />)
}
