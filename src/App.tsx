import { useMemo, useState } from 'react'
import { ArrowLeft, ArrowUpRight, Search, VenetianMask, X } from 'lucide-react'
import { initialPosts } from './data'
import type { Post } from './types'

const formatDate = (date: string) =>
  new Date(`${date}T12:00:00`).toLocaleDateString('en-US', {
    month: 'long', day: 'numeric', year: 'numeric',
  })

function App() {
  const [activePost, setActivePost] = useState<Post | null>(null)
  const [query, setQuery] = useState('')

  const filteredPosts = useMemo(() => initialPosts
    .filter((post) => [post.title, post.excerpt, post.content]
      .join(' ').toLowerCase().includes(query.toLowerCase()))
    .sort((a, b) => b.date.localeCompare(a.date)), [query])

  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="wordmark" href="#" onClick={() => setActivePost(null)}>
          <span className="mark"><VenetianMask size={17} strokeWidth={1.7} /></span>
          looksmatcher
        </a>
      </header>

      <main>
        {activePost ? (
          <article className="article-view">
            <button className="back-link" onClick={() => setActivePost(null)}>
              <ArrowLeft size={15} /> Main page
            </button>
            <div className="article-heading">
              <span className="eyebrow">{formatDate(activePost.date)}</span>
              <h1>{activePost.title}</h1>
              <p className="article-excerpt">{activePost.excerpt}</p>
            </div>
            <div className="article-rule" />
            <div className="article-body">
              {activePost.content.split(/\n\s*\n/).map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
            <div className="article-end"><span>—</span></div>
            <button className="back-link bottom-back" onClick={() => setActivePost(null)}>
              <ArrowLeft size={15} /> Back
            </button>
          </article>
        ) : (
          <>
            <section className="hero">
              <div className="hero-copy">
                <h1>Looks<em>Matcher</em></h1>
                <p>The best blog for all things looks!</p>
              </div>
            </section>

            <section className="writing-section" id="writing">
              <div className="section-top">
                <div>
                  <h2>Recent matches</h2>
                </div>
                <label className="search-box">
                  <Search size={15} />
                  <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Find your match..." />
                  {query && <button aria-label="Clear search" onClick={() => setQuery('')}><X size={14} /></button>}
                </label>
              </div>

              <div className="post-list">
                {filteredPosts.map((post, index) => (
                  <button className="post-row" key={post.id} onClick={() => setActivePost(post)}>
                    <span className="post-index">{String(index + 1).padStart(2, '0')}</span>
                    <span className="post-main">
                      <span className="post-title">{post.title}</span>
                      <span className="post-excerpt">{post.excerpt}</span>
                    </span>
                    <span className="post-date">{formatDate(post.date)}</span>
                    <span className="post-arrow"><ArrowUpRight size={17} /></span>
                  </button>
                ))}
                {filteredPosts.length === 0 && (
                  <div className="empty-state">No matches for you! :-(</div>
                )}
              </div>
            </section>

          </>
        )}
      </main>

      <footer className="footer">
        <span>© 2026 LOOKSMATCHER</span>
        <span>THIS WEBSITE IS A PARODY!!! <span className="footer-star">✳</span></span>
        <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>BACK TO TOP ↑</button>
      </footer>
    </div>
  )
}

export default App
