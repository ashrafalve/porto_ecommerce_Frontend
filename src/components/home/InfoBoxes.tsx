const items = [
  {
    title: 'FREE SHIPPING & RETURN',
    text: 'Free shipping on all orders over $99.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/>
        <path d="M15 18H3"/>
        <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/>
        <circle cx="7.5" cy="18" r="2"/>
        <circle cx="17.5" cy="18" r="2"/>
      </svg>
    ),
  },
  {
    title: 'MONEY BACK GUARANTEE',
    text: '100% money back guarantee.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect width="20" height="14" x="2" y="5" rx="2"/>
        <line x1="2" x2="22" y1="10" y2="10"/>
      </svg>
    ),
  },
  {
    title: 'ONLINE SUPPORT 24/7',
    text: 'Lorem ipsum dolor sit amet.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
      </svg>
    ),
  },
]

export default function InfoBoxes() {
  return (
    <div className="container">
      <div className="infoBoxes">
        {items.map((i) => (
          <div className="infoBox" key={i.title}>
            <div className="infoIcon" aria-hidden>
              {i.icon}
            </div>
            <div>
              <h4>{i.title}</h4>
              <p>{i.text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
