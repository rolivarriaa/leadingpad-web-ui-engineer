import { useState } from 'react'
import TableHeader from './TableHeader'
import TableRow from './TableRow'
import TableToolbar from './TableToolbar'
import Pagination from '../Pagination/Pagination'

export const Table = ({ data, onEdit, onAdd }) => {
  const [search, setSearch] = useState('')
  const [sortColumn, setSortColumn] = useState('id')
  const [sortDir, setSortDir] = useState('asc')
  const [currentPage, setCurrentPage] = useState(1)
  const [rowsPerPage, setRowsPerPage] = useState(10)
  const [selectedRows, setSelectedRows] = useState([])
  const [openMenuId, setOpenMenuId] = useState(null)

  // filter by user name.
  const filtered = data.filter(user =>
    user.name.toLowerCase().includes(search.toLowerCase())
  )

  // order.
  const sorted = [...filtered].sort((a, b) => {
    const valA = a[sortColumn]
    const valB = b[sortColumn]
    if (valA < valB) return sortDir === 'asc' ? -1 : 1
    if (valA > valB) return sortDir === 'asc' ? 1 : -1
    return 0
  })

  // pagination
  const start = (currentPage - 1) * rowsPerPage
  const paginated = sorted.slice(start, start + rowsPerPage)

  const handleSort = (col) => {
    if (sortColumn === col) {
      setSortDir(sortDir === 'asc' ? 'desc' : 'asc')
    } else {
      setSortColumn(col)
      setSortDir('asc')
    }
  }

  const toggleSelectRow = (id) => {
    setSelectedRows(prev =>
      prev.includes(id) ? prev.filter(rowId => rowId !== id) : [...prev, id]
    )
  }

  const toggleSelectAll = () => {
    if (selectedRows.length === paginated.length) {
      setSelectedRows([])
    } else {
      setSelectedRows(paginated.map(u => u.id))
    }
  }

  return (
    <div className="table-container">
      <TableToolbar search={search} onSearch={setSearch} onAdd={onAdd} />

      <div className="table-wrapper">
        <table className="table">
          <TableHeader
            sortColumn={sortColumn}
            sortDir={sortDir}
            onSort={handleSort}
            onSelectAll={toggleSelectAll}
            allSelected={selectedRows.length === paginated.length && paginated.length > 0}
          />
          <tbody>
            {paginated.map(user => (
              <TableRow
                key={user.id}
                user={user}
                isSelected={selectedRows.includes(user.id)}
                onSelect={() => toggleSelectRow(user.id)}
                openMenuId={openMenuId}
                onMenuToggle={setOpenMenuId}
                onEdit={onEdit}
              />
            ))}
          </tbody>
        </table>
      </div>

      <Pagination
        total={filtered.length}
        currentPage={currentPage}
        rowsPerPage={rowsPerPage}
        onPageChange={setCurrentPage}
        onRowsPerPageChange={(n) => {
          setRowsPerPage(n)
          setCurrentPage(1)
        }}
      />
    </div>
  )
}