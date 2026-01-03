import PageHeader from '../components/common/PageHeader'
import { blogPosts } from '../data/blog'

export default function BlogPage() {
  return (
    <>
      <PageHeader title="Blog" crumbs={[{ label: 'Home', to: '/' }, { label: 'Blog' }]} />

      <div className="section">
        <div className="container">
          <div className="blogGrid">
            {blogPosts.map((p) => (
              <article className="blogCard" key={p.id}>
                <div className="blogMedia">
                  <img src={p.image} alt={p.title} />
                </div>
                <div className="blogBody">
                  <div className="blogMeta">
                    <span className="pill">{p.category}</span>
                    <span className="muted" style={{ fontSize: 13 }}>{p.date}</span>
                  </div>
                  <div className="blogTitle">{p.title}</div>
                  <div className="muted" style={{ marginTop: 8, lineHeight: 1.6 }}>{p.excerpt}</div>
                  <button type="button" className="btn" style={{ marginTop: 14 }}>
                    Read More
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </>
  )
 }
