export const statusStyles = {
  'In development': {
    color: '#d29922',
    background: 'rgba(210,153,34,0.13)',
    border: 'rgba(210,153,34,0.45)',
  },
  'Live': {
    color: 'var(--green)',
    background: 'rgba(63,185,80,0.13)',
    border: 'rgba(63,185,80,0.45)',
  },
  'Planned': {
    color: '#8b949e',
    background: 'rgba(139,148,158,0.13)',
    border: 'rgba(139,148,158,0.45)',
  },
}

export default function Projects() {
  const projects = [
    {
      tag: '// active build',
      title: '4 Aces',
      subtitle: 'An AI software delivery team',
      description: "Can a team of AI agents deliver software the way a human team does? Four agents, Product, Dev, QA and Release, work through a Jira board and a GitHub repo. I write the spec and review the work.",
      status: 'In development',
      badges: ['AI Agents', 'Claude Code', 'MCP', 'Jira', 'GitHub'],
    },
    {
      tag: '// up next',
      title: 'AI-Assisted Trading Platform',
      subtitle: 'Testing trading ideas with real data',
      description: "The first full-size project for the 4 Aces team. It will test trading ideas against historical market data, then run them on paper before any real money is involved. The aim is to find out what actually holds up, not to chase a magic formula.",
      status: 'Planned',
      badges: ['Python', 'Market Data', 'Backtesting', 'AI Agents'],
    },
    {
      tag: '// active build',
      title: 'Guardian',
      subtitle: 'Environmental Security Intelligence',
      description: "Your office has locked down WiFi and firewalls. Your home has smart TVs, tablets and doorbells all sharing one network. Guardian checks the network around you and warns you before a problem reaches your device.",
      status: 'In development',
      badges: ['AI', 'Cyber Security', 'Python'],
    },
    {
      tag: '// active build',
      title: 'Cortex',
      subtitle: 'Private AI assistant',
      description: "Most company knowledge is buried in documents nobody can find. Cortex uses a private, locally hosted LLM to answer questions from it, so nothing leaves the building.",
      status: 'In development',
      badges: ['Python', 'Local LLM', 'RAG', 'Private AI'],
    },
    {
      tag: '// this site',
      title: 'briankilpatrick.dev',
      subtitle: 'Personal site and project hub',
      description: "A reason to get hands-on with a modern stack and AI-assisted development. It hosts my projects and tracks what I'm learning.",
      status: 'Live',
      badges: ['Next.js', 'Vercel', 'JavaScript'],
    },
    {
      tag: '// planned',
      title: 'Holiday Rental Platform',
      subtitle: 'Full-stack booking platform on AWS',
      description: "A booking site with a calendar and payments, built on a deliberately different stack. The real purpose is to learn cloud infrastructure properly.",
      status: 'Planned',
      badges: ['AWS', 'React', 'Node.js', 'Stripe'],
    },
  ]

  return (
    <section id="projects" style={{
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
          // projects
        </p>

        <h2 style={{
          fontSize: '32px',
          fontWeight: 300,
          marginBottom: '48px',
          letterSpacing: '-0.01em',
        }}>
          What I'm building
        </h2>

        <div className="projects-grid">
          {projects.map(project => (
            <div key={project.title} style={{
              background: statusStyles[project.status].background,
              border: '0.5px solid ' + statusStyles[project.status].border,
              borderRadius: '8px',
              padding: '28px',
              display: 'flex',
              flexDirection: 'column',
            }}>
              <p className="mono" style={{
                fontSize: '11px',
                color: 'var(--accent)',
                marginBottom: '8px',
                opacity: 0.7,
              }}>
                {project.tag}
              </p>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px', marginBottom: '4px' }}>
                <h3 style={{ fontSize: '20px', fontWeight: 500, lineHeight: 1.3, minWidth: 0, overflowWrap: 'anywhere' }}>{project.title}</h3>
                <span className="mono" style={{
                  fontSize: '11px',
                  padding: '3px 8px',
                  borderRadius: '4px',
                  color: statusStyles[project.status].color,
                  border: '0.5px solid',
                  borderColor: statusStyles[project.status].color,
                  background: statusStyles[project.status].color + '15',
                  flexShrink: 0,
                  whiteSpace: 'nowrap',
                }}>
                  {project.status}
                </span>
              </div>
              <p style={{
                fontSize: '13px',
                color: 'var(--accent)',
                marginBottom: '16px',
                fontStyle: 'italic',
              }}>
                {project.subtitle}
              </p>
              <p style={{
                fontSize: '14px',
                color: 'var(--text-secondary)',
                lineHeight: 1.7,
                marginBottom: '20px',
              }}>
                {project.description}
              </p>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: 'auto' }}>
                {project.badges.map(badge => (
                  <span key={badge} className="mono" style={{
                    fontSize: '11px',
                    padding: '3px 8px',
                    borderRadius: '4px',
                    color: 'var(--text-secondary)',
                    border: '0.5px solid var(--border)',
                    background: 'var(--bg-tertiary)',
                  }}>
                    {badge}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}