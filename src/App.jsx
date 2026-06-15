import { useState } from 'react'
import TablePage from './pages/TablePage.jsx'
import Modal from './components/Modal/Modal.jsx'
import UserForm from './components/Modal/UserForm.jsx'
import { users as initialUsers } from './data/users.js'


function App() {
  const [users, setUsers] = useState(initialUsers)
  const [modal, setModal] = useState({ open: false, mode: 'add', user: null })

  const openEdit = (user) => setModal({ open: true, mode: 'edit', user })
  const openAdd = () => setModal({ open: true, mode: 'add', user: null })
  const closeModal = () => setModal(prev => ({ ...prev, open: false }))

  const handleSave = (formData) => {
    if (modal.mode === 'edit') {
      setUsers(prev => prev.map(u => u.id === modal.user.id ? { ...u, ...formData } : u))
    } else {
      const newId = Math.max(...users.map(u => u.id)) + 1
      setUsers(prev => [...prev, { id: newId, ...formData }])
    }
    closeModal()
  }

  return (
    <div className="app">
      <TablePage data={users} onEdit={openEdit} onAdd={openAdd} />

      <Modal
        isOpen={modal.open}
        onClose={closeModal}
        title={modal.mode === 'edit' ? 'Edit User' : 'Add User'}
      >
        <UserForm
          user={modal.user}
          onSave={handleSave}
          onCancel={closeModal}
        />
      </Modal>
    </div>
  )
}

export default App
