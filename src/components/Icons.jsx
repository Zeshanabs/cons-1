// Small inline icon set (stroke icons, inherit currentColor).
const base = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'square', 'aria-hidden': true }

export const Phone = (p) => (
  <svg viewBox="0 0 24 24" width="16" height="16" {...base} {...p}><path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2" /></svg>
)
export const Mail = (p) => (
  <svg viewBox="0 0 24 24" width="16" height="16" {...base} {...p}><path d="M3 5h18v14H3z" /><path d="m3 6 9 7 9-7" /></svg>
)
export const Pin = (p) => (
  <svg viewBox="0 0 24 24" width="16" height="16" {...base} {...p}><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>
)
export const Clock = (p) => (
  <svg viewBox="0 0 24 24" width="16" height="16" {...base} {...p}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
)
export const Arrow = (p) => (
  <svg viewBox="0 0 24 12" width="22" height="11" {...base} {...p}><path d="M0 6h22M17 1l5 5-5 5" /></svg>
)
export const ArrowLeft = (p) => (
  <svg viewBox="0 0 24 12" width="22" height="11" {...base} {...p}><path d="M24 6H2M7 1 2 6l5 5" /></svg>
)
export const Close = (p) => (
  <svg viewBox="0 0 24 24" width="22" height="22" {...base} {...p}><path d="M5 5l14 14M19 5 5 19" /></svg>
)
export const Bed = (p) => (
  <svg viewBox="0 0 24 24" width="16" height="16" {...base} {...p}><path d="M3 18V6M3 14h18v4M21 14v-3a3 3 0 0 0-3-3h-7v6" /><circle cx="7" cy="11" r="1.6" /></svg>
)
export const Area = (p) => (
  <svg viewBox="0 0 24 24" width="16" height="16" {...base} {...p}><path d="M4 4h16v16H4z" /><path d="M4 9h3M4 14h3M9 4v3M14 4v3" /></svg>
)
export const Check = (p) => (
  <svg viewBox="0 0 24 24" width="16" height="16" {...base} {...p}><path d="m4 12 5 5L20 6" /></svg>
)
export const Download = (p) => (
  <svg viewBox="0 0 24 24" width="18" height="18" {...base} {...p}><path d="M12 3v12M7 10l5 5 5-5M4 20h16" /></svg>
)
export const Expand = (p) => (
  <svg viewBox="0 0 24 24" width="18" height="18" {...base} {...p}><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" /></svg>
)
export const Quote = (p) => (
  <svg viewBox="0 0 48 36" width="48" height="36" fill="currentColor" aria-hidden="true" {...p}><path d="M0 36V20Q0 6 14 0l3 5Q8 9 8 17h8v19zm26 0V20q0-14 14-20l3 5q-9 4-9 12h8v19z" /></svg>
)
export const WhatsApp = (p) => (
  <svg viewBox="0 0 32 32" width="28" height="28" fill="currentColor" aria-hidden="true" {...p}>
    <path d="M16 3C8.8 3 3 8.7 3 15.8c0 2.5.7 4.9 2 7L3 29l6.4-2a13.2 13.2 0 0 0 6.6 1.8c7.2 0 13-5.7 13-12.9S23.2 3 16 3zm0 23.5c-2.1 0-4.2-.6-6-1.7l-.4-.3-3.8 1.2 1.2-3.7-.3-.4a10.6 10.6 0 0 1-1.8-5.8C4.9 9.9 9.9 5.2 16 5.2s11.1 4.7 11.1 10.6S22.1 26.5 16 26.5zm6.1-7.9c-.3-.2-2-1-2.3-1.1-.3-.1-.5-.2-.8.2l-1 1.3c-.2.2-.4.2-.7.1a8.7 8.7 0 0 1-4.3-3.7c-.3-.6.3-.5 1-1.8.1-.2 0-.4 0-.6l-1-2.5c-.3-.7-.6-.6-.8-.6h-.7a1.3 1.3 0 0 0-1 .4 4 4 0 0 0-1.2 3c0 1.7 1.3 3.4 1.5 3.7.2.2 2.5 3.8 6 5.3 2.3 1 3.2 1 4.3.9.7-.1 2-.8 2.3-1.6.3-.8.3-1.5.2-1.6-.1-.2-.3-.3-.6-.4z" />
  </svg>
)
export const Facebook = (p) => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true" {...p}><path d="M14 8V6c0-.9.6-1 1-1h2V2h-3c-3 0-4 2-4 4v2H8v3h2v11h4V11h3l.5-3z" /></svg>
)
export const Instagram = (p) => (
  <svg viewBox="0 0 24 24" width="16" height="16" {...base} strokeLinecap="round" {...p}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".6" fill="currentColor" /></svg>
)
export const LinkedIn = (p) => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true" {...p}><path d="M4 9h4v12H4zM6 3a2 2 0 1 1 0 4 2 2 0 0 1 0-4zm5 6h3.8v1.7c.5-1 1.8-2 3.7-2 4 0 4.5 2.6 4.5 6V21h-4v-5.6c0-1.4 0-3.1-1.9-3.1s-2.1 1.5-2.1 3V21h-4z" /></svg>
)
export const YouTube = (p) => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true" {...p}><path d="M23 7.5a3 3 0 0 0-2.1-2.1C19 5 12 5 12 5s-7 0-8.9.4A3 3 0 0 0 1 7.5 31 31 0 0 0 .6 12 31 31 0 0 0 1 16.5a3 3 0 0 0 2.1 2.1C5 19 12 19 12 19s7 0 8.9-.4a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .4-4.5 31 31 0 0 0-.4-4.5zM9.7 15.2V8.8l5.8 3.2z" /></svg>
)

export const socialIcon = { Facebook, Instagram, LinkedIn, YouTube }
