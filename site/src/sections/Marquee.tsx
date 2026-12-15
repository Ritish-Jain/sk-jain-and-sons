import ScrollVelocity from '@/components/ScrollVelocity'

export default function Marquee() {
  return (
    <div className="border-y border-gold/30 bg-maroon py-4 text-cream" aria-hidden="true">
      <ScrollVelocity
        texts={['Punjabi Suits ✦ Phulkari ✦ Kurtis ✦ Palazzo Sets ✦ Dupattas ✦ Laces ✦ Zari Threads ✦ Embroidery Threads ✦ Beads & Tilla ✦ ']}
        velocity={40}
        numCopies={4}
        fontSize="clamp(1.25rem, 3vw, 2rem)"
        fontWeight={500}
        className="font-display italic"
      />
    </div>
  )
}
