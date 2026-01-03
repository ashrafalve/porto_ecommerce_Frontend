import { Link } from 'react-router-dom'

type Crumb = {
  label: string
  to?: string
}

interface Props {
  title: string
  crumbs?: Crumb[]
}

export default function PageHeader({ title, crumbs }: Props) {
  const safeCrumbs: Crumb[] = crumbs && crumbs.length > 0 ? crumbs : [{ label: 'Home', to: '/' }, { label: title }]

  return (
    <div className="pageHeader">
      <div className="container pageHeaderInner">
        <h1 className="pageTitle">{title}</h1>
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          {safeCrumbs.map((c, idx) => {
            const isLast = idx === safeCrumbs.length - 1
            return (
              <span key={`${c.label}-${idx}`} className="crumb">
                {c.to && !isLast ? <Link to={c.to}>{c.label}</Link> : <span>{c.label}</span>}
                {!isLast ? <span className="crumbSep">/</span> : null}
              </span>
            )
          })}
        </nav>
      </div>
    </div>
  )
 }
