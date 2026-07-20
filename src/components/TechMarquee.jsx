const techStack = [
  'React', 'Node.js', 'Python', 'AWS', 'TypeScript', 'Docker',
  'Kubernetes', 'PostgreSQL', 'MongoDB', 'FastAPI', 'Next.js', 'GraphQL',
]

export default function TechMarquee() {
  const items = [...techStack, ...techStack]

  return (
    <div className="tech-marquee" aria-hidden="true">
      <div className="tech-marquee-track">
        {items.map((tech, i) => (
          <span key={`${tech}-${i}`} className="tech-marquee-item">
            {tech}
          </span>
        ))}
      </div>
    </div>
  )
}
