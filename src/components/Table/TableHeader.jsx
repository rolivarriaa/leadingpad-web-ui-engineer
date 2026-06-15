import React from 'react'

function TableHeader({ sortColumn, sortDir, onSort, onSelectAll, allSelected }) {
  const COLUMNS = [
  { key: 'id', label: '#', sortable: true },
  { key: 'name', label: 'Name', sortable: true },
  { key: 'description', label: 'Description', sortable: false },
  { key: 'status', label: 'Status', sortable: true },
  { key: 'rate', label: 'Rate', sortable: false },
  { key: 'balance', label: 'Balance', sortable: false },
  { key: 'deposit', label: 'Deposit', sortable: false },
]

  return (
    <thead className="table__head">
      <tr className="table__row table__row--header">
        <th className="table__cell table__cell--header table__cell--checkbox">
          <input type="checkbox" checked={allSelected} onChange={onSelectAll} />
        </th>
        {COLUMNS.map(col => (
          <React.Fragment key={col.key}>
            <th
              className={`table__cell table__cell--header ${col.sortable ? 'table__cell--sortable' : ''} ${col.key === 'id' ? 'table__cell--id' : ''}`}
              onClick={() => col.sortable && onSort(col.key)}
            >
              {col.label}
              {col.sortable && (sortColumn === col.key || col.key === 'id') && (
                <span className="table__sort-icon">
                  {sortColumn === col.key ? (sortDir === 'asc' ? ' ↑' : ' ↓') : ' ⇅'}
                </span>
              )}
            </th>
            {col.key === 'id' && (
              <th className="table__cell table__cell--header table__cell--edit" />
            )}
          </React.Fragment>
        ))}
        <th className="table__cell table__cell--header table__cell--actions" />
      </tr>
    </thead>
  )
}

export default TableHeader