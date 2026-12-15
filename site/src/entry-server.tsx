import { renderToString } from 'react-dom/server'
import App from './App'
export { business, structuredData, collections, seoKeywords } from './business'

export function render() {
  return renderToString(<App />)
}
