import React from 'react'
import editIcon from '../../assets/icons-font/pencil-fiiled.svg?url'
import filterIcon from '../../assets/icons-font/icon-filter.svg?url'
import plusIcon from '../../assets/icons-font/icon-plus.svg?url'
import chevronLeftIcon from '../../assets/icons-font/icon-arrow-left.svg?url'
import chevronRightIcon from '../../assets/icons-font/icon-arrow-right.svg?url'
import emailIcon from '../../assets/icons-font/icon-send-email.svg?url'
import inviteIcon from '../../assets/icons-font/icon-user-add.svg?url'
import searchIcon from '../../assets/icons-font/icon-search.svg?url'
import dotsIcon from '../../assets/icons-font/icon-dots.svg?url'
import costIcon from '../../assets/icons-font/icon-cost.svg?url'

const iconMap = {
  edit: editIcon,
  filter: filterIcon,
  plus: plusIcon,
  'chevron-left': chevronLeftIcon,
  'chevron-right': chevronRightIcon,
  email: emailIcon,
  invite: inviteIcon,
  search: searchIcon,
  dots: dotsIcon,
  cost: costIcon,
}

function Icon({ name, className = '', alt = '', ...props }) {
  const src = iconMap[name]

  if (!src) {
    return <i className={`icon icon--${name} ${className}`} aria-hidden="true" {...props} />
  }

  return (
    <img
      className={`icon icon--${name} ${className}`}
      src={src}
      alt={alt}
      aria-hidden={alt === '' ? 'true' : undefined}
      {...props}
    />
  )
}

export default Icon
