export default function Experience() {
  const companies = [
    {
      name: 'Oak National Academy',
      period: '2026 - 2027',
      roles: [
        {
          title: 'Head of Engineering',
          period: 'Aug 2026 - Jan 2027',
          current: true,
          description: "My first public sector role, on a fixed-term contract. Oak is a government-funded body providing free curriculum resources and AI tools for teachers. I lead four engineering managers and a delivery manager, covering nine teams and about fifty engineers. The job is bringing structure to a function that has grown fast, hiring platform engineers, and leading the engineering side of a company-wide privileged access programme.",
          badges: ['Engineering Leadership', 'Public Sector', 'Security', 'Privileged Access', 'Hiring'],
        },
      ],
    },
    {
      name: 'Cirata (formerly WANdisco)',
      period: '2013 - 2025',
      summary: 'From junior QA engineer to Director of Engineering',
      roles: [
        {
          title: 'Director of Engineering',
          period: '2024 - 2025',
          description: "Leading a global engineering organisation of thirty people across five direct reports and multiple product lines. Accountable for delivery, quality, and performance across distributed teams serving enterprise customers worldwide.",
          badges: ['Engineering Leadership', 'Communication', 'Policy', 'Strategy', 'Delivery Governance'],
        },
        {
          title: 'Engineering Manager',
          period: '2022 - 2024',
          description: "Building and growing people became the job. Recruitment, coaching, career development, performance - and working closely with Product and Testing to improve how we delivered together. This is where I understood what leadership actually means.",
          badges: ['Engineering Management', 'Coaching', 'Recruitment', 'People Leadership'],
        },
        {
          title: 'Project Manager / Scrum Master',
          period: '2018 - 2022',
          badges: ['Agile', 'Scrum', 'SAFe', 'Value Delivery', 'Continuous Improvement'],
        },
        {
          title: 'Software Developer / Senior Software Developer',
          period: '2014 - 2018',
          badges: ['Java', 'Linux', 'Bash', 'CI/CD', 'Build & Release'],
        },
        {
          title: 'QA Engineer',
          period: '2013 - 2014',
          badges: ['QA', 'Testing', 'Automation', 'Git', 'SVN'],
        },
      ],
    },
  ]

  return (
    <section id="experience" style={{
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
          // experience
        </p>

        <h2 style={{
          fontSize: '32px',
          fontWeight: 300,
          marginBottom: '48px',
          letterSpacing: '-0.01em',
        }}>
          Experience
        </h2>

        {companies.map(company => (
          <div key={company.name} style={{ marginBottom: '16px' }}>
            <div style={{ marginBottom: '24px' }}>
              <h3 style={{
                fontSize: '22px',
                fontWeight: 400,
                marginBottom: '4px',
              }}>
                {company.name}
              </h3>
              <p className="mono" style={{
                fontSize: '12px',
                color: 'var(--text-secondary)',
              }}>
                {company.period}
              </p>
              {company.summary && (
                <p style={{
                  fontSize: '13px',
                  color: 'var(--text-secondary)',
                  marginTop: '4px',
                  fontStyle: 'italic',
                }}>
                  {company.summary}
                </p>
              )}
            </div>

            {company.roles.map((role, index) => (
              <div key={role.title} style={{
                display: 'flex',
                gap: '24px',
                paddingBottom: '40px',
              }}>
                <div style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  flexShrink: 0,
                }}>
                  <div style={{
                    width: '10px',
                    height: '10px',
                    borderRadius: '50%',
                    background: role.current ? 'var(--accent)' : 'var(--border)',
                    border: '2px solid',
                    borderColor: role.current ? 'var(--accent)' : 'var(--text-secondary)',
                    flexShrink: 0,
                    marginTop: '4px',
                  }} />
                  {index < company.roles.length - 1 && (
                    <div style={{
                      width: '1px',
                      flex: 1,
                      background: 'var(--border)',
                      marginTop: '8px',
                    }} />
                  )}
                </div>
                <div>
                  <p className="mono" style={{
                    fontSize: '11px',
                    color: 'var(--accent)',
                    marginBottom: '4px',
                    opacity: 0.7,
                  }}>
                    {role.period}
                  </p>
                  <h4 style={{
                    fontSize: '18px',
                    fontWeight: 500,
                    marginBottom: '12px',
                  }}>
                    {role.title}
                  </h4>
                  {role.description && (
                    <p style={{
                      fontSize: '15px',
                      color: 'var(--text-secondary)',
                      lineHeight: 1.7,
                      marginBottom: '12px',
                    }}>
                      {role.description}
                    </p>
                  )}
                  <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                    {role.badges.map((badge, badgeIndex) => {
                      const colours = ['#378add', '#3fb950', '#d29922', '#bc8cff', '#f47067']
                      const colour = colours[badgeIndex % colours.length]
                      return (
                        <span key={badge} className="mono" style={{
                          fontSize: '10px',
                          padding: '2px 8px',
                          borderRadius: '4px',
                          color: colour,
                          border: '0.5px solid ' + colour + '40',
                          background: colour + '10',
                        }}>
                          {badge}
                        </span>
                      )
                    })}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ))}

        <div style={{ marginTop: '16px' }}>
          <a href="/cv.pdf" className="mono" style={{
            fontSize: '12px',
            color: 'var(--accent)',
            textDecoration: 'none',
          }}>
            download full cv →
          </a>
          <div style={{ marginTop: '48px' }}>
            <p className="mono" style={{
              fontSize: '12px',
              color: 'var(--accent)',
              letterSpacing: '0.1em',
              marginBottom: '24px',
              opacity: 0.8,
            }}>
              // credentials
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {[
                { name: "Cybersecurity and Digital Risk Management, Queen's University Belfast", year: null, status: 'pending', note: 'part-time, 10-week short course, Jan 2027' },
                { name: 'AI in Project Management', year: null, status: 'pending', note: 'in progress' },
                { name: 'PRINCE2 v7 Foundation & Practitioner', year: '2026', status: 'complete' },
                { name: 'Change Management v3 Foundation & Practitioner', year: '2026', status: 'complete' },
                { name: 'CSM - Certified Scrum Master', year: null, status: 'complete' },
                { name: 'ITIL', year: null, status: 'upcoming', note: 'planned' },
              ].map(cert => (
                <div key={cert.name} style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <div style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    flexShrink: 0,
                    background: cert.status === 'complete' ? 'var(--green)' :
                                cert.status === 'pending' ? '#d29922' : 'transparent',
                    border: '2px solid',
                    borderColor: cert.status === 'complete' ? 'var(--green)' :
                                 cert.status === 'pending' ? '#d29922' : 'var(--border)',
                  }} />
                  <div>
                    <span style={{
                      fontSize: '14px',
                      color: cert.status === 'upcoming' ? 'var(--text-secondary)' : 'var(--text-primary)',
                      opacity: cert.status === 'upcoming' ? 0.5 : 1,
                    }}>
                      {cert.name}
                    </span>
                    {cert.year && (
                      <span className="mono" style={{ fontSize: '11px', color: 'var(--text-secondary)', marginLeft: '8px', opacity: 0.6 }}>
                        {cert.year}
                      </span>
                    )}
                    {cert.note && (
                      <span className="mono" style={{ fontSize: '11px', color: 'var(--accent)', marginLeft: '8px', opacity: 0.6 }}>
                        // {cert.note}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}