import { useState } from 'react'

function SearchBar({ onSearch, disabled }) {
  const [query, setQuery] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    if (query.trim() === '') return
    onSearch(query.trim())
  }

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Cari kota..."
      />
      <button type="submit" disabled={disabled}>
        {disabled ? 'Mencari...' : 'Cari'}
      </button>
    </form>
  )
}

export default SearchBar
