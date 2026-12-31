import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { API } from '../api';

function Login() {
  const navigate = useNavigate();
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('player');
  const [message, setMessage] = useState('');

  async function submit() {
    try {
      const action = isRegister ? 'register' : 'login';
      const res = await fetch(API + '/auth/' + action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password, role })
      });
      const data = await res.json();

      if (!res.ok) return setMessage(data.message);

      if (isRegister) {
        setIsRegister(false);
        return setMessage('Registered. Now log in.');
      }

      localStorage.setItem('token', data.token);
      localStorage.setItem('role', data.role);
      localStorage.setItem('name', data.name);
      navigate(data.role === 'player' ? '/' : '/dashboard');
    } catch (err) {
      setMessage('Cannot reach the server');
    }
  }

  function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    localStorage.removeItem('name');
    setPassword('');
    setMessage('Logged out');
    navigate('/login');
  }

  if (localStorage.getItem('role')) {
    return (
      <div className="form">
        <h2>Hi, {localStorage.getItem('name')}</h2>
        <button className="btn-primary" onClick={logout}>Log out</button>
      </div>
    );
  }

  return (
    <div className="form">
      <h2>{isRegister ? 'Register' : 'Log in'}</h2>

      {isRegister && (
        <div className="field">
          <label>Name</label>
          <input value={name} onChange={(e) => setName(e.target.value)} />
        </div>
      )}
      <div className="field">
        <label>Email</label>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
      </div>
      <div className="field">
        <label>Password</label>
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
      </div>
      {isRegister && (
        <div className="field">
          <label>Register as</label>
          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="player">Player</option>
            <option value="owner">Court owner</option>
          </select>
        </div>
      )}

      <button className="btn-primary" onClick={submit}>{isRegister ? 'Register' : 'Log in'}</button>
      <button className="link" onClick={() => { setIsRegister(!isRegister); setMessage(''); }}>
        {isRegister ? 'I already have an account' : 'Create a new account'}
      </button>
      <p>{message}</p>
    </div>
  );
}

export default Login;
