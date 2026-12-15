import ScrollVelocity from '@/components/ScrollVelocity'

/** Bazaar banner: moves with the visitor's scroll, not on its own. */
export default function Marquee() {
  return (
    <div className="bg-madder py-3 text-pat" aria-hidden="true">
      <ScrollVelocity
        texts={['Punjabi Suits ◆ Phulkari ◆ Woollen Suits ◆ Kurtis ◆ Dupattas ◆ Laces ◆ Zari ◆ Embroidery Threads ◆ Tilla ◆ ']}
        velocity={30}
        numCopies={4}
        fontSize="clamp(1.4rem, 3vw, 2.1rem)"
        className="font-display"
      />
    </div>
  )
}
