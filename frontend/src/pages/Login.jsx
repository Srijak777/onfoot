import { useState } from 'react';

function Login() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  async function send(action) {
    try {
      const res = await fetch('http://localhost:5000/api/auth/' + action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password })
      });
      const data = await res.json();

      if (!res.ok) {
        setMessage(data.message);
      } else if (action === 'register') {
        setMessage('Registered. Now log in.');
      } else {
        localStorage.setItem('token', data.token);
        setMessage('Welcome ' + data.name);
      }
    } catch (err) {
      setMessage('Cannot reach the server');
    }
  }

  return (
    <div style={{ maxWidth: 350, margin: '40px auto' }}>
      <h2>ONFOOT</h2>
      <p>Name (only for register)</p>
      <input value={name} onChange={(e) => setName(e.target.value)} />
      <p>Email</p>
      <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <p>Password</p>
      <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
      <br /><br />
      <button onClick={() => send('login')}>Log in</button>
      <button onClick={() => send('register')}>Register</button>
      <p>{message}</p>
    </div>
  );
}

export default Login;
