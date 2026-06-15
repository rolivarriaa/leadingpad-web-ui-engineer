import React from 'react'
import TableBadge from './TableBadge'
import ContextMenu from './ContextMenu'
import Icon from '../Icon/Icon'

function TableRow({ user, isSelected, onSelect, openMenuId, onMenuToggle, onEdit }) {
  const isNegative = user.balance.startsWith('-')

  return (
    <tr className={`table__row table__row--body ${isSelected ? 'table__row--selected' : ''}`}>
      <td className="table__cell table__cell--checkbox" data-label="">
        <input type="checkbox" checked={isSelected} onChange={onSelect} />
      </td>
     
      <td className="table__cell table__cell--id" data-label="#">{user.id}</td>
       <td className="table__cell table__cell--edit" data-label="">
        <button className="table__edit-btn" onClick={() => onEdit(user)} aria-label="Edit">
          <Icon name="edit" alt="Edit" />
        </button>
      </td>
      <td className="table__cell table__cell--name" data-label="Name">
        <span className="table__name">{user.name}</span>
        <span className="table__sub">{user.phone}</span>
      </td>
      <td className="table__cell table__cell--description" data-label="Description">
        {user.description}
      </td>
      <td className="table__cell" data-label="Status">
        <TableBadge status={user.status} />
      </td>
      <td className="table__cell" data-label="Rate">
        {user.rate}
        <span className="table__currency">CAD</span>
      </td>
      <td
        className={`table__cell table__cell--balance ${isNegative ? 'table__cell--negative' : 'table__cell--positive'}`}
        data-label="Balance"
      >
        {user.balance}
        <span className="table__currency">CAD</span>
      </td>
      <td className="table__cell" data-label="Deposit">
        {user.deposit}
        <span className="table__currency">CAD</span>
      </td>
      <td className="table__cell table__cell--actions" data-label="">
        <ContextMenu
          isOpen={openMenuId === user.id}
          onToggle={() => onMenuToggle(openMenuId === user.id ? null : user.id)}
        />
      </td>
    </tr>
  )
}

export default TableRow