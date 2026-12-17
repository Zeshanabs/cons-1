// Status pill for public-sector works: Ongoing / Completed / Bid Submitted.
const STYLES = {
  Ongoing: 'border-bronze/60 text-bronze-light',
  Completed: 'border-emerald-400/50 text-emerald-300',
  'Bid Submitted': 'border-sky-300/50 text-sky-200',
}
export default function StatusPill({ status, light = false }) {
  const lightStyles = { Ongoing: 'border-bronze text-bronze', Completed: 'border-emerald-700/50 text-emerald-800', 'Bid Submitted': 'border-sky-800/40 text-sky-900' }
  return <span className={`status-pill ${(light ? lightStyles : STYLES)[status] || ''}`}>{status}</span>
}
