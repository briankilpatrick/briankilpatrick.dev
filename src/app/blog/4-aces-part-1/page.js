import Link from 'next/link'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'
import { posts } from '../posts'
import PostBody from './PostBody'

const post = posts.find(({ slug }) => slug === '4-aces-part-1')
const date = '2026-12-23'
const url = '/blog/' + post.slug

export const metadata = {
  metadataBase: new URL('https://www.briankilpatrick.dev'),
  title: post.title + ' - Brian Kilpatrick',
  description: post.description,
  alternates: { canonical: url },
  openGraph: {
    type: 'article',
    title: post.title,
    description: post.description,
    url,
    siteName: 'Brian Kilpatrick',
    locale: 'en_GB',
    publishedTime: date,
    authors: ['Brian Kilpatrick'],
  },
  twitter: {
    card: 'summary_large_image',
    title: post.title,
    description: post.description,
  },
}

export default function Post() {
  const displayDate = new Date(date).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  })

  return (
    <>
      <Navbar />
      <main style={{ padding: '64px 32px 80px' }}>
        <article style={{ maxWidth: '720px', margin: '0 auto' }}>
          <Link href="/#blog" className="mono" style={{
            fontSize: '12px',
            color: 'var(--accent)',
            textDecoration: 'none',
          }}>
            ← back to blog
          </Link>

          <h1 style={{
            fontSize: '36px',
            fontWeight: 300,
            letterSpacing: '-0.01em',
            lineHeight: 1.25,
            marginTop: '32px',
            marginBottom: '12px',
          }}>
            {post.title}
          </h1>

          <time dateTime={date} className="mono" style={{
            display: 'block',
            fontSize: '12px',
            color: 'var(--text-secondary)',
            marginBottom: '40px',
          }}>
            {displayDate}
          </time>

          <div className="post-body">
            <PostBody />
          </div>
        </article>
      </main>
      <Footer />
    </>
  )
}
