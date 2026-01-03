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
                  <div className="featureIcon">⚡</div>
                  <div>
                    <div className="featureTitle">Fast Shipping</div>
                    <div className="muted" style={{ fontSize: 13 }}>Free shipping over $99</div>
                  </div>
                </div>
                <div className="featureCard">
                  <div className="featureIcon">✓</div>
                  <div>
                    <div className="featureTitle">Quality Products</div>
                    <div className="muted" style={{ fontSize: 13 }}>Curated items and deals</div>
                  </div>
                </div>
                <div className="featureCard">
                  <div className="featureIcon">✉</div>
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
