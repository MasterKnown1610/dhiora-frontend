export default function GoogleIcon({ name, className = '', size = 24, filled = false }) {
  return (
    <span
      className={`material-symbols-outlined google-icon ${filled ? 'google-icon--filled' : ''} ${className}`.trim()}
      style={{ fontSize: size }}
      aria-hidden="true"
    >
      {name}
    </span>
  )
}
