import React from 'react'
import { Table } from '../components/Table/Table'

function TablePage({ data, onEdit, onAdd }) {
  return (
    <div className="page">
      <div className="page__content">
        <Table data={data} onEdit={onEdit} onAdd={onAdd} />
      </div>
    </div>
  )
}

export default TablePage
