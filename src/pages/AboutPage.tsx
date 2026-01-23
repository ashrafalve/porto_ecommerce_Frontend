import PageHeader from '../components/common/PageHeader'

export default function AboutPage() {
  return (
    <>
      <PageHeader title="About" crumbs={[{ label: 'Home', to: '/' }, { label: 'About' }]} />

      <div className="section">
        <div className="container">
          <div className="twoCol">
            <div className="panel">
              <div className="panelTitle">Our Story</div>
              <div className="muted" style={{ marginTop: 8, lineHeight: 1.7 }}>
                Porto Clone is a demo storefront layout inspired by Porto eCommerce Demo 14.
                This page is filled with realistic content blocks to help you build out a full website.
              </div>
              <div style={{ marginTop: 12, display: 'grid', gap: 10 }}>
                <div className="statRow">
                  <div className="statNum">10+</div>
                  <div>
                    <div style={{ fontWeight: 900 }}>Years in business</div>
                    <div className="muted" style={{ fontSize: 13 }}>Trusted by thousands of customers</div>
                  </div>
                </div>
                <div className="statRow">
                  <div className="statNum">50k</div>
                  <div>
                    <div style={{ fontWeight: 900 }}>Orders shipped</div>
                    <div className="muted" style={{ fontSize: 13 }}>Fast and reliable delivery</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="panel">
              <div className="panelTitle">Why Shop With Us</div>
              <div className="featureCards">
                <div className="featureCard">
                  <div className="featureIcon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
                    </svg>
                  </div>
                  <div>
                    <div className="featureTitle">Fast Shipping</div>
                    <div className="muted" style={{ fontSize: 13 }}>Free shipping over $99</div>
                  </div>
                </div>
                <div className="featureCard">
                  <div className="featureIcon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                      <polyline points="22 4 12 14.01 9 11.01"/>
                    </svg>
                  </div>
                  <div>
                    <div className="featureTitle">Quality Products</div>
                    <div className="muted" style={{ fontSize: 13 }}>Curated items and deals</div>
                  </div>
                </div>
                <div className="featureCard">
                  <div className="featureIcon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                      <polyline points="22,6 12,13 2,6"/>
                    </svg>
                  </div>
                  <div>
                    <div className="featureTitle">Support</div>
                    <div className="muted" style={{ fontSize: 13 }}>Online support 24/7</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="section" style={{ paddingTop: 18 }}>
            <div className="panel">
              <div className="panelTitle">Meet the Team</div>
              <div className="teamGrid">
                {[
                  { name: 'Sarah Johnson', role: 'Store Manager' },
                  { name: 'Michael Lee', role: 'Product Specialist' },
                  { name: 'Ana Gomez', role: 'Customer Support' },
                ].map((m) => (
                  <div className="teamCard" key={m.name}>
                    <img
                      className="teamAvatar"
                      src={`https://placehold.co/240x240/png?text=${encodeURIComponent(m.name.split(' ')[0])}`}
                      alt={m.name}
                    />
                    <div style={{ fontWeight: 900, marginTop: 10 }}>{m.name}</div>
                    <div className="muted" style={{ fontSize: 13, marginTop: 4 }}>{m.role}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
 }
