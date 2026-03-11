import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { LogOut } from 'lucide-react';

const Dashboard = () => {
  const [currentUser, setCurrentUser] = useState(null);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    // Check auth
    const userStr = localStorage.getItem('user');
    if (!userStr) {
      navigate('/login');
      return;
    }
    const user = JSON.parse(userStr);
    setCurrentUser(user);
    fetchUsers(user._id);
  }, []);

  const fetchUsers = async (userId) => {
    try {
      const response = await axios.get('http://localhost:3000/api/users', {
        headers: {
          'x-user-id': userId
        }
      });
      setUsers(response.data);
    } catch (err) {
      setError('Failed to fetch users');
      if (err.response?.status === 401) {
        handleLogout();
      }
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  const handlePermissionChange = async (userId, permissionType, currentValue) => {
    if (currentUser?.role !== 'admin') {
      alert('Only admins can change permissions.');
      return;
    }

    // Optimistic UI update
    const previousUsers = [...users];
    setUsers(users.map(u => {
      if (u._id === userId) {
        return {
          ...u,
          permissions: {
            ...u.permissions,
            [permissionType]: !currentValue
          }
        };
      }
      return u;
    }));

    try {
      const updateData = { [permissionType]: !currentValue };
      await axios.patch(`http://localhost:3000/api/users/${userId}/permissions`, updateData, {
        headers: {
          'x-user-id': currentUser._id
        }
      });
    } catch (err) {
      // Revert if failed
      setUsers(previousUsers);
      alert('Failed to update permission');
      console.error(err);
    }
  };

  if (loading) return <div className="center-page">Loading dashboard...</div>;

  return (
    <div className="container">
      <div className="dashboard-header-block">
        <div className="user-badge">
          Logged in as: <span className="badge-role">{currentUser?.username} ({currentUser?.role})</span>
        </div>
        <button onClick={handleLogout} className="btn btn-outline" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
          <LogOut size={18} /> Logout
        </button>
      </div>

      <h1>User Permissions Management</h1>
      <p className="subtitle">Manage user access across the platform.</p>

      {error && <div className="alert-error">{error}</div>}

      <div className="table-container">
        <table className="table">
          <thead>
            <tr>
              <th>Username</th>
              <th>Role</th>
              <th>Read</th>
              <th>Write</th>
            </tr>
          </thead>
          <tbody>
            {users.map(user => (
              <tr key={user._id}>
                <td><strong>{user.username}</strong></td>
                <td><span className="role-tag">{user.role}</span></td>
                <td>
                  <input
                    type="checkbox"
                    className="checkbox-modern"
                    checked={user.permissions?.read || false}
                    disabled={currentUser?.role !== 'admin'}
                    onChange={() => handlePermissionChange(user._id, 'read', user.permissions?.read || false)}
                  />
                </td>
                <td>
                  <input
                    type="checkbox"
                    className="checkbox-modern"
                    checked={user.permissions?.write || false}
                    disabled={currentUser?.role !== 'admin'}
                    onChange={() => handlePermissionChange(user._id, 'write', user.permissions?.write || false)}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Dashboard;
