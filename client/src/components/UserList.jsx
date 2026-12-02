import './UserList.css'

function UserList({ users, loading, onEdit, onDelete }) {
  if (loading) {
    return (
      <div className="user-list-card">
        <h2>📋 Users List</h2>
        <div className="loading">
          <div className="spinner"></div>
          <p>Loading users...</p>
        </div>
      </div>
    )
  }

  if (users.length === 0) {
    return (
      <div className="user-list-card">
        <h2>📋 Users List</h2>
        <div className="empty-state">
          <div className="empty-icon">📭</div>
          <h3>No users yet</h3>
          <p>Add your first user to get started</p>
        </div>
      </div>
    )
  }

  return (
    <div className="user-list-card">
      <div className="list-header">
        <h2>📋 Users List</h2>
        <span className="user-count">{users.length} {users.length === 1 ? 'user' : 'users'}</span>
      </div>

      <div className="user-grid">
        {users.map((user) => (
          <div key={user._id} className="user-card">
            <div className="user-avatar">
              {user.name.charAt(0).toUpperCase()}
            </div>
            
            <div className="user-info">
              <h3 className="user-name">{user.name}</h3>
              <p className="user-email">✉️ {user.email}</p>
              <div className="user-details">
                <span className="user-age">🎂 {user.age} years</span>
                <span className="user-address">📍 {user.address}</span>
              </div>
            </div>

            <div className="user-actions">
              <button
                onClick={() => onEdit(user)}
                className="btn-action btn-edit"
                title="Edit user"
              >
                ✏️ Edit
              </button>
              <button
                onClick={() => onDelete(user._id)}
                className="btn-action btn-delete"
                title="Delete user"
              >
                🗑️ Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default UserList
