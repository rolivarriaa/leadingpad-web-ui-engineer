import React, { useState, useEffect } from 'react'
import Button from '../Button/Button'

const EMPTY_FORM = { name: '', phone: '', description: '', status: 'open', rate: '', balance: '', deposit: '' }

function UserForm({ user, onSave, onCancel }) {
  const [form, setForm] = useState(user || EMPTY_FORM)

  useEffect(() => {
    setForm(user || EMPTY_FORM)
  }, [user])

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  return (
    <form className="user-form" onSubmit={(e) => { e.preventDefault(); onSave(form) }}>
      <div className="user-form__grid">
        <div className="user-form__field">
          <label className="user-form__label">Name</label>
          <input className="user-form__input" name="name" value={form.name} onChange={handleChange} required />
        </div>
        <div className="user-form__field">
          <label className="user-form__label">Phone</label>
          <input className="user-form__input" name="phone" value={form.phone} onChange={handleChange} />
        </div>
        <div className="user-form__field user-form__field--full">
          <label className="user-form__label">Description</label>
          <textarea className="user-form__input user-form__input--textarea" name="description" value={form.description} onChange={handleChange} rows={3} />
        </div>
        <div className="user-form__field">
          <label className="user-form__label">Status</label>
          <select className="user-form__input" name="status" value={form.status} onChange={handleChange}>
            <option value="open">Open</option>
            <option value="paid">Paid</option>
            <option value="due">Due</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>
        <div className="user-form__field">
          <label className="user-form__label">Rate</label>
          <input className="user-form__input" name="rate" value={form.rate} onChange={handleChange} />
        </div>
        <div className="user-form__field">
          <label className="user-form__label">Balance</label>
          <input className="user-form__input" name="balance" value={form.balance} onChange={handleChange} />
        </div>
        <div className="user-form__field">
          <label className="user-form__label">Deposit</label>
          <input className="user-form__input" name="deposit" value={form.deposit} onChange={handleChange} />
        </div>
      </div>
      <div className="user-form__actions">
        <Button type="button" variant="secondary" onClick={onCancel}>Cancel</Button>
        <Button type="submit">Save</Button>
      </div>
    </form>
  )
}

export default UserForm
