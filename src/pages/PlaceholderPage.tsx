interface Props {
  title: string
}

export default function PlaceholderPage({ title }: Props) {
  return (
    <div className="section">
      <div className="container">
        <h1 className="sectionTitle">{title}</h1>
        <div className="muted" style={{ fontSize: 14 }}>
          This is a placeholder page.
        </div>
      </div>
    </div>
  )
}
