import Link from 'next/link'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'
import { posts } from '../posts'

const post = posts.find(({ slug }) => slug === '4-aces-part-2')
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
  },
}

export default function Post() {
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

          <p className="mono" style={{
            fontSize: '12px',
            color: 'var(--text-secondary)',
            marginBottom: '40px',
          }}>
            {'// coming soon'}
          </p>

          <div className="post-body">
            <p>Part 1 covered the plan and the setup. This post will cover what happened when the four Aces started running sprints on their own overnight.</p>
            <p>I’ll publish it once I have enough nights of results to say something useful. It will cover:</p>
            <ul>
              <li>what they built, and how close it came to what I had in mind</li>
              <li>how many stories they finished each night, and how much work QA sent back</li>
              <li>how much of my Claude Pro allowance each night used, and what that works out at per story</li>
              <li>where it went wrong, especially in the handoffs between the Aces</li>
              <li>whether a stronger model for the Dev Ace was worth the extra usage</li>
              <li>what it says about using AI agents as a delivery team</li>
            </ul>
            <p>Until then, <Link href="/blog/4-aces-part-1">read part 1: planning an AI delivery team</Link>.</p>
          </div>
        </article>
      </main>
      <Footer />
    </>
  )
}
