import React from 'react'
import Button from '../Button/Button'
import SearchBar from '../SearchBar/SearchBar'
import Icon from '../Icon/Icon'

function TableToolbar({ search, onSearch, onAdd }) {
  return (
   <div className="table__toolbar">
      <div className="table__toolbar-left">
        <button className="table__filter-btn" aria-label="Filter">
          <Icon name="filter" alt="Filter" />
        </button>
        <SearchBar value={search} onChange={onSearch} />
      </div>
      <Button onClick={onAdd}>
        <Icon name="plus" alt="Add" /> Add User
      </Button>
    </div>
  )
}

export default TableToolbar