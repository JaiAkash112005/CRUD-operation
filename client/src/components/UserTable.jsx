import React from 'react';

const UserTable = ({ 
  users, 
  onEdit, 
  onDelete, 
  onSort, 
  sortConfig,
  currentPage,
  itemsPerPage,
  indexOfFirstItem
}) => {
  const getSortClass = (column) => {
    if (sortConfig.key === column) {
      return sortConfig.direction === 'asc' ? 'sort-asc' : 'sort-desc';
    }
    return 'sortable';
  };

  const getInitials = (name) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  const getAvatarColor = (name) => {
    const colors = [
      '#6366f1', '#8b5cf6', '#ec4899', '#ef4444', 
      '#f59e0b', '#10b981', '#06b6d4', '#3b82f6'
    ];
    const index = name.charCodeAt(0) % colors.length;
    return colors[index];
  };

  return (
    <div className="table-container">
      <table className="table">
        <thead>
          <tr>
            <th>S.No</th>
            <th 
              className={getSortClass('name')}
              onClick={() => onSort('name')}
            >
              Name
            </th>
            <th 
              className={getSortClass('age')}
              onClick={() => onSort('age')}
            >
              Age
            </th>
            <th 
              className={getSortClass('city')}
              onClick={() => onSort('city')}
            >
              City
            </th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.length === 0 ? (
            <tr>
              <td colSpan="5" style={{ textAlign: 'center', padding: '2rem', color: '#6b7280' }}>
                No users found
              </td>
            </tr>
          ) : (
            users.map((user, index) => (
              <tr key={user.id}>
                <td>{indexOfFirstItem + index + 1}</td>
                <td>
                  <div className="user-info">
                    <div 
                      className="user-avatar"
                      style={{ backgroundColor: getAvatarColor(user.name) }}
                    >
                      {getInitials(user.name)}
                    </div>
                    <span className="user-name">{user.name}</span>
                  </div>
                </td>
                <td>{user.age}</td>
                <td>{user.city}</td>
                <td>
                  <div className="action-buttons">
                    <button
                      className="btn btn-success btn-sm"
                      onClick={() => onEdit(user)}
                    >
                      <span>✏️</span>
                      Edit
                    </button>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => onDelete(user.id)}
                    >
                      <span>🗑️</span>
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default UserTable;