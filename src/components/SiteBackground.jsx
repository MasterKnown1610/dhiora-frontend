export default function SiteBackground({ mousePosition = { x: 0, y: 0 } }) {
  return (
    <div className="site-background" aria-hidden="true">
      <div className="site-background-base" />
      <div className="hero-mesh site-background-mesh" />
      <div className="hero-grid-pattern site-background-grid" />
      <div className="hero-glow hero-glow--1" />
      <div className="hero-glow hero-glow--2" />
      <div className="hero-glow hero-glow--3" />
      <div className="hero-glow hero-glow--4" />
      <div
        className="cursor-blur site-cursor-blur"
        style={{
          left: `${mousePosition.x}px`,
          top: `${mousePosition.y}px`,
          opacity: mousePosition.x && mousePosition.y ? 1 : 0,
        }}
      />
    </div>
  )
}
