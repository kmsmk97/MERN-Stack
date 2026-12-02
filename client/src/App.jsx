import { useState, useEffect } from 'react'
import axios from 'axios'
import UserForm from './components/UserForm'
import UserList from './components/UserList'
import './App.css'

const API_URL = '/api/users'

function App() {
  const [users, setUsers] = useState([])
  const [editingUser, setEditingUser] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchUsers()
  }, [])

  const fetchUsers = async () => {
    try {
      setLoading(true)
      setError(null)
      const response = await axios.get(API_URL)
      setUsers(response.data.data)
    } catch (err) {
      setError('Failed to fetch users. Please try again.')
      console.error('Error fetching users:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleAddUser = async (userData) => {
    try {
      setError(null)
      const response = await axios.post(API_URL, userData)
      setUsers([response.data.data, ...users])
      return { success: true }
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Failed to add user'
      setError(errorMessage)
      return { success: false, error: errorMessage }
    }
  }

  const handleUpdateUser = async (userData) => {
    try {
      setError(null)
      const response = await axios.put(`${API_URL}/${editingUser._id}`, userData)
      setUsers(users.map(user => 
        user._id === editingUser._id ? response.data.data : user
      ))
      setEditingUser(null)
      return { success: true }
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Failed to update user'
      setError(errorMessage)
      return { success: false, error: errorMessage }
    }
  }

  const handleDeleteUser = async (id) => {
    if (!window.confirm('Are you sure you want to delete this user?')) {
      return
    }

    try {
      setError(null)
      await axios.delete(`${API_URL}/${id}`)
      setUsers(users.filter(user => user._id !== id))
    } catch (err) {
      setError('Failed to delete user. Please try again.')
      console.error('Error deleting user:', err)
    }
  }

  const handleEdit = (user) => {
    setEditingUser(user)
  }

  const handleCancelEdit = () => {
    setEditingUser(null)
  }

  return (
    <div className="app">
      <header className="app-header">
        <div className="container">
          <h1>👥 User Management System</h1>
          <p>MERN Stack CRUD Application</p>
        </div>
      </header>

      <main className="container main-content">
        {error && (
          <div className="alert alert-error">
            {error}
            <button onClick={() => setError(null)} className="alert-close">×</button>
          </div>
        )}

        <div className="content-grid">
          <div className="form-section">
            <UserForm
              onSubmit={editingUser ? handleUpdateUser : handleAddUser}
              editingUser={editingUser}
              onCancelEdit={handleCancelEdit}
            />
          </div>

          <div className="list-section">
            <UserList
              users={users}
              loading={loading}
              onEdit={handleEdit}
              onDelete={handleDeleteUser}
            />
          </div>
        </div>
      </main>

      <footer className="app-footer">
        <div className="container">
          <p>Built with MongoDB, Express, React & Node.js</p>
        </div>
      </footer>
    </div>
  )
}

export default App
