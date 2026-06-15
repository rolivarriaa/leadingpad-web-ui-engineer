import React, { useEffect, useRef } from 'react'
import Icon from '../Icon/Icon'

function ContextMenu({isOpen, onToggle}) {
  const ref = useRef(null)

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        if (isOpen) onToggle()
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [isOpen, onToggle])

  return (
    <div className="context-menu" ref={ref}>
      <button className="context-menu__trigger" onClick={onToggle} aria-label="Open menu">
        <Icon name="dots" alt="Menu" />
      </button>
      {isOpen && (
        <div className="context-menu__dropdown">
          <button className="context-menu__item">
            <span>Invite Consumer</span>
            <Icon name="invite" alt="Invite" />
          </button>
          <button className="context-menu__item">
            <span>Send Email</span>
            <Icon name="email" alt="Email" />
          </button>
          <button className="context-menu__item context-menu__item--accent">
            <span>Manage Cost Details</span>
            <Icon name="cost" alt="Cost" />
          </button>
        </div>
      )}
    </div>
  )
}

export default ContextMenu