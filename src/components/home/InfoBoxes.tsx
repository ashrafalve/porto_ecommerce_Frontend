const items = [
  {
    title: 'FREE SHIPPING & RETURN',
    text: 'Free shipping on all orders over $99.',
    icon: '🚚',
  },
  {
    title: 'MONEY BACK GUARANTEE',
    text: '100% money back guarantee.',
    icon: '💳',
  },
  {
    title: 'ONLINE SUPPORT 24/7',
    text: 'Lorem ipsum dolor sit amet.',
    icon: '💬',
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
