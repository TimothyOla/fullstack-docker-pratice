import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [message, setMessage] = useState('');
  const [users, setUsers] = useState([]);
  const [health, setHealth] = useState('');

  useEffect(() => {
    // Test backend connection
    axios.get('/api/health')
      .then(res => setHealth(res.data.status))
      .catch(() => setHealth('down'));

    // Fetch users
    axios.get('/api/users')
      .then(res => setUsers(res.data))
      .catch(err => console.error(err));
  }, []);

  const fetchMessage = () => {
    axios.get('/api/')
      .then(res => setMessage(res.data))
      .catch(err => setMessage('Backend not reachable'));
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Fullstack Docker Practice</h1>
        <p>React + Flask + MySQL + Nginx</p>

        <button onClick={fetchMessage} style={{padding: '10px 20px', fontSize: '16px', margin: '20px'}}>
          Test Backend Connection
        </button>

        {message && <p style={{background: '#282c34', padding: '15px', borderRadius: '8px'}}>{message}</p>}

        <p>Backend health: <strong>{health || 'checking...'}</strong></p>

        <h2>Users from MySQL</h2>
        {users.length === 0 ? (
          <p>No users yet (or DB not ready)</p>
        ) : (
          <ul>
            {users.map(user => (
              <li key={user.id}>{user.name} - {user.email}</li>
            ))}
          </ul>
        )}
      </header>
    </div>
  );
}

export default App;