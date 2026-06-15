import React, { useEffect, useRef, useState } from 'react'
import Icon from '../Icon/Icon'

function Pagination({ total, currentPage, rowsPerPage, onPageChange, onRowsPerPageChange }) {
  const [showRowsMenu, setShowRowsMenu] = useState(false)
  const ref = useRef(null)
  const totalPages = Math.max(1, Math.ceil(total / rowsPerPage))
  const rowOptions = [5, 10, 15, 20, 30, 40, 50]

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setShowRowsMenu(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const startItem = total === 0 ? 0 : (currentPage - 1) * rowsPerPage + 1
  const endItem = Math.min(currentPage * rowsPerPage, total)


  return (
   <div className="pagination">
      <span className="pagination__info">
        {startItem}-{endItem} of {total}
      </span>
      <div className="pagination__right">
        <div className="pagination__rows-selector" ref={ref}>
          <button onClick={() => setShowRowsMenu(!showRowsMenu)}>
            Rows per page: {rowsPerPage} <Icon name="chevron-down" alt="Toggle rows menu" />
          </button>
          {showRowsMenu && (
            <ul className="pagination__rows-menu">
              {rowOptions.map(n => (
                <li
                  key={n}
                  className={`pagination__rows-option ${n === rowsPerPage ? 'pagination__rows-option--active' : ''}`}
                  onClick={() => {
                    onRowsPerPageChange(n)
                    setShowRowsMenu(false)
                  }}
                >
                  {n}
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="pagination__nav">
          <span className="pagination__pages">{currentPage}/{totalPages}</span>
          <button
            className="pagination__btn"
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage === 1}
            aria-label="Previous page"
          >
            <Icon name="chevron-left" alt="Previous page" />
          </button>
          <button
            className="pagination__btn"
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            aria-label="Next page"
          >
            <Icon name="chevron-right" alt="Next page" />
          </button>
        </div>
      </div>
    </div>
  )
}

export default Pagination