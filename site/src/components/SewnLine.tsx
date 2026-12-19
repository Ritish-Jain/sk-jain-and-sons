import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'

/** True once the element has scrolled into view. `armed` stays false without JavaScript, so content is never hidden. */
export function useSeen<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const [state, setState] = useState<'idle' | 'armed' | 'seen'>('idle')
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setState('seen'); io.disconnect() }
      else setState('armed')
    }, { rootMargin: '0px 0px -12% 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return { ref, state }
}

/** A running stitch that a needle sews across when it scrolls into view. */
export default function SewnLine({ className }: { className?: string }) {
  const { ref, state } = useSeen<HTMLDivElement>()
  return (
    <div ref={ref} data-sewn={state} className={cn('sewn-line', className)} aria-hidden="true">
      <span className="sewn-thread" />
      <span className="sewn-needle" />
    </div>
  )
}
