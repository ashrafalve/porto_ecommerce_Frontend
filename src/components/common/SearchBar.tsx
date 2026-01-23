import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'

const categories = ['All Categories', 'Electronics', 'Accessories', 'Computers']

export default function SearchBar() {
  const navigate = useNavigate()
  const [category, setCategory] = useState(categories[0])
  const [term, setTerm] = useState('')

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    console.log('Search:', { term, category })

    const params = new URLSearchParams()
    if (term.trim()) params.set('q', term.trim())
    if (category !== categories[0]) params.set('cat', category)

    navigate(`/shop?${params.toString()}`)
  }

  return (
    <form className="searchBar" onSubmit={onSubmit}>
      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        {categories.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>

      <input
        value={term}
        onChange={(e) => setTerm(e.target.value)}
        placeholder="Search products..."
        aria-label="Search"
      />

      <button className="searchBtn" type="submit" aria-label="Search">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="11" r="8"></circle>
          <path d="m21 21-4.35-4.35"></path>
        </svg>
      </button>
    </form>
  )
}
