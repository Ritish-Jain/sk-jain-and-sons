import { renderToString } from 'react-dom/server'
import App, { type Page } from './App'
export { business, structuredData, servicePageData, collections } from './business'
export { servicePages } from './servicePages'

export function render(page: Page = 'home') {
  return renderToString(<App page={page} />)
}
