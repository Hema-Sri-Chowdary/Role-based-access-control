import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { LogIn } from 'lucide-react';

const Login = () => {
  const [isRegistering, setIsRegistering] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleAuth = async (e) => {
    e.preventDefault();
    setError('');
    
    if (!username || !password) {
      setError('Please fill in all fields');
      return;
    }

    setLoading(true);
    try {
      const endpoint = isRegistering ? 'http://localhost:3000/api/register' : 'http://localhost:3000/api/login';
      const response = await axios.post(endpoint, {
        username: username.trim().toLowerCase(),
        password: password.trim()
      });

      // Save user to local storage
      localStorage.setItem('user', JSON.stringify(response.data));
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to login');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="center-page">
      <div className="card">
        <h1 style={{ textAlign: 'center' }}>
          {isRegistering ? 'Create Account' : 'Welcome Back'}
        </h1>
        <p className="subtitle" style={{ textAlign: 'center' }}>
          {isRegistering ? 'Register to get started' : 'Sign in to access your dashboard'}
        </p>

        {error && <div className="alert-error">{error}</div>}

        <form onSubmit={handleAuth}>
          <div className="form-group">
            <label className="form-label">Username</label>
            <input
              type="text"
              className="form-input"
              placeholder="admin1, admin2, user1, etc."
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-input"
              placeholder="••••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Processing...' : (
              <>
                <LogIn size={20} /> {isRegistering ? 'Create Account' : 'Sign In'}
              </>
            )}
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>
          <button 
            type="button" 
            className="btn-outline" 
            style={{ border: 'none', color: 'var(--text-muted)' }}
            onClick={() => {
              setIsRegistering(!isRegistering);
              setError('');
              setPassword('');
              setUsername('');
            }}
          >
            {isRegistering ? 'Already have an account? Sign In' : 'Need an account? Create one'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;
