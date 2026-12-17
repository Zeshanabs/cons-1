// Inline KV monogram used ONLY where the strokes must animate (preloader,
// page transition). TODO: replace these paths with the official monogram paths
// (copied from /public/logo/kv-monogram.svg, which is currently a placeholder).
export default function Monogram({ className = '', strokeColor = '#F6F1E7', svgRef }) {
  return (
    <svg ref={svgRef} viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
      <rect data-draw x="4" y="4" width="112" height="112" stroke="#AA784E" strokeWidth="2" />
      <path data-draw d="M26 28 V92 M26 60 L54 28 M34 52 L56 92" stroke={strokeColor} strokeWidth="5" strokeLinecap="square" />
      <path data-draw d="M62 28 L80 92 L98 28" stroke={strokeColor} strokeWidth="5" strokeLinecap="square" strokeLinejoin="miter" />
      <path data-slash d="M70 100 L92 20" stroke="#AA784E" strokeWidth="6" />
    </svg>
  )
}
