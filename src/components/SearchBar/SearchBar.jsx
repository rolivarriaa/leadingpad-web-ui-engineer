import React from 'react'
import Icon from '../Icon/Icon'

function SearchBar({ value, onChange }) {
  return (
<div className="search-bar">
      <Icon name="search" className="search-bar__icon" alt="Search" />
      <input
        className="search-bar__input"
        type="text"
        placeholder="Search..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  )
}

export default SearchBar