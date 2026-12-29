import { services } from './company.js'

// A drill core: one rock type for each of the five services.
const rocks = [
  { base: '#8d9a94', flecks: ['#5f6d67', '#c3ccc7', '#3f4b46'] },
  { base: '#2f7d66', flecks: ['#7fc4a8', '#17503f', '#a9dcc6'] },
  { base: '#d9dedb', flecks: ['#9aa6a0', '#ffffff', '#6f7c76'] },
  { base: '#e6c831', flecks: ['#a98c0c', '#fff0a0', '#7a6508'] },
  { base: '#345f8c', flecks: ['#86b1da', '#1c3a5a', '#c4dbf0'] },
]

// Seeded, so the rock looks the same on every visit.
function random(seed) {
  let s = seed
  return () => (s = (s * 16807) % 2147483647) / 2147483647
}

function shapes(seed) {
  const r = random(seed * 7919 + 13)
  return Array.from({ length: 80 }, () => {
    const x = r() * 200
    const y = r() * 140
    const size = 1.5 + r() * r() * 13
    const points = Array.from({ length: 5 }, (_, i) => {
      const a = (i / 5) * Math.PI * 2 + r()
      const d = size * (0.5 + r() * 0.6)
      return `${(x + Math.cos(a) * d).toFixed(1)},${(y + Math.sin(a) * d).toFixed(1)}`
    }).join(' ')
    return { points, tone: Math.floor(r() * 3) }
  })
}

const segments = rocks.map((rock, i) => ({ ...rock, shapes: shapes(i + 1) }))

export default function DrillCore() {
  return (
    <nav className="core" aria-label="Our services">
      {services.map((service, i) => (
        <a key={service.id} href={`#${service.id}`}>
          <span className="core-rock">
            <svg viewBox="0 0 200 140" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              <rect width="200" height="140" fill={segments[i].base} />
              {segments[i].shapes.map((s, j) => (
                <polygon key={j} points={s.points} fill={segments[i].flecks[s.tone]} />
              ))}
            </svg>
          </span>
          <span className="core-label">{service.name}</span>
        </a>
      ))}
    </nav>
  )
}
