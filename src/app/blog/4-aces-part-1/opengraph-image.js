import { ImageResponse } from 'next/og'
import { posts } from '../posts'

const post = posts.find(({ slug }) => slug === '4-aces-part-1')

export const alt = post.title
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

// The preview image shown when the post is shared on LinkedIn and similar.
export default function Image() {
  return new ImageResponse(
    (
      <div style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '80px',
        background: '#0d1117',
        borderBottom: '12px solid #378add',
      }}>
        <div style={{ fontSize: '30px', color: '#378add' }}>briankilpatrick.dev</div>
        <div style={{ fontSize: '72px', lineHeight: 1.2, color: '#e6edf3' }}>{post.title}</div>
        <div style={{ fontSize: '30px', color: '#8b949e' }}>Brian Kilpatrick</div>
      </div>
    ),
    size,
  )
}
