import Link from 'next/link'
import { posts } from '../blog/posts'
import { statusStyles } from './Projects'

export default function Blog() {
  return (
    <section id="blog" style={{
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
          // blog
        </p>

        <h2 style={{
          fontSize: '32px',
          fontWeight: 300,
          marginBottom: '16px',
          letterSpacing: '-0.01em',
        }}>
          From the field
        </h2>

        <p style={{
          fontSize: '16px',
          color: 'var(--text-secondary)',
          lineHeight: 1.8,
          marginBottom: '48px',
          maxWidth: '600px',
        }}>
          I'll be using this space to share thoughts on engineering leadership, AI, cyber security, delivery, and the technology challenges shaping modern organisations. Some posts will be technical, some strategic, and some simply lessons learned along the way.
        </p>

        <div className="projects-grid">
          {posts.map(post => {
            const published = post.status === 'Published'
            const linked = published || post.preview
            const colours = published ? statusStyles['Live'] : statusStyles['Planned']
            const boxStyle = {
              background: colours.background,
              border: '0.5px solid ' + colours.border,
              borderRadius: '8px',
              padding: '28px',
              display: 'flex',
              flexDirection: 'column',
              color: 'var(--text-primary)',
              textDecoration: 'none',
            }
            const content = (
              <>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px', marginBottom: '16px' }}>
                  <h3 style={{ fontSize: '20px', fontWeight: 500, lineHeight: 1.3, minWidth: 0, overflowWrap: 'anywhere' }}>{post.title}</h3>
                  <span className="mono" style={{
                    fontSize: '11px',
                    padding: '3px 8px',
                    borderRadius: '4px',
                    color: colours.color,
                    border: '0.5px solid',
                    borderColor: colours.color,
                    background: colours.color + '15',
                    flexShrink: 0,
                    whiteSpace: 'nowrap',
                  }}>
                    {post.status}
                  </span>
                </div>
                <p style={{
                  fontSize: '14px',
                  color: 'var(--text-secondary)',
                  lineHeight: 1.7,
                }}>
                  {post.description}
                </p>
                {linked && (
                  <p className="mono" style={{
                    fontSize: '12px',
                    color: 'var(--accent)',
                    marginTop: 'auto',
                    paddingTop: '20px',
                  }}>
                    {published ? 'read post →' : "what's coming →"}
                  </p>
                )}
              </>
            )

            return linked ? (
              <Link key={post.slug} href={'/blog/' + post.slug} style={boxStyle}>{content}</Link>
            ) : (
              <div key={post.slug} style={boxStyle}>{content}</div>
            )
          })}
        </div>
      </div>
    </section>
  )
}