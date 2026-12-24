import { renderToString } from 'react-dom/server'
import App, { type Page } from './App'
export { business, structuredData, collections } from './business'

export function render(page: Page = 'home') {
  return renderToString(<App page={page} />)
}
