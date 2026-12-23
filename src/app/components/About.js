export default function About() {
  return (
    <section id="about" style={{
      padding: '80px 32px',
      borderBottom: '0.5px solid var(--border)',
    }}>
      <div className="container">
        <p className="mono" style={{
          fontSize: '12px',
          color: 'var(--accent)',
          letterSpacing: '0.1em',
          marginBottom: '24px',
          opacity: 0.8,
        }}>
          // about
        </p>

        <h2 className="mono" style={{
          fontSize: '32px',
          fontWeight: 400,
          marginBottom: '32px',
          letterSpacing: '0.02em',
          color: 'var(--text-secondary)',
        }}>
          <span style={{ color: 'var(--accent)', marginRight: '8px' }}>$</span>
          whoami
        </h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <p style={{ fontSize: '16px', color: 'var(--text-secondary)', lineHeight: 1.8 }}>
            I'm an engineering leader looking for my next role, leading engineers and the managers around them.
          </p>
          <p style={{ fontSize: '16px', color: 'var(--text-secondary)', lineHeight: 1.8 }}>
            I'm currently Head of Engineering at Oak National Academy, a government-funded body providing free curriculum resources and AI tools for teachers. I lead the engineering managers behind nine teams and about fifty engineers. Since joining I've brought structure to a function that had grown fast, led hiring and tightened up security.
          </p>
          <p style={{ fontSize: '16px', color: 'var(--text-secondary)', lineHeight: 1.8 }}>
            I started out testing software, then writing it, and worked my way up to running the teams that build it. Before Oak I was Director of Engineering at an enterprise software company, leading around thirty people across the UK, US, Europe, India and South America.
          </p>
          <p style={{ fontSize: '16px', color: 'var(--text-secondary)', lineHeight: 1.8 }}>
            I lead by bringing people with me rather than directing from above. That means clear priorities, honest feedback and light-touch standards. What I'm most proud of isn't a product or a metric, it's the teams: engineers who grew into leads, and people who cared about quality and held themselves accountable.
          </p>
          <p style={{ fontSize: '16px', color: 'var(--text-secondary)', lineHeight: 1.8 }}>
            I like to know how things work, so I stay hands-on. I'm building 4 Aces, a team of four AI agents that plan, build, test and release software the way a human team would, to see how far that can really go. I'm also building Guardian, a security tool for remote workers, and working through cyber security training.
          </p>
        </div>
      </div>
    </section>
  )
}