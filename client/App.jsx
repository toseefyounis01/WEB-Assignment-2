import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';

function App() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  async function register(event) {
    event.preventDefault();
    setMessage('Registering...');
    try {
      const response = await fetch('/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password })
      });
      const data = await response.json();
      if (response.ok) {
        setMessage('Account created for ' + data.name + '.');
        setPassword('');
      } else {
        setMessage(data.message);
      }
    } catch {
      setMessage('Could not reach the server. Please try again.');
    }
  }

  return (
    <main>
      <h1>Create an account</h1>
      <form onSubmit={register}>
        <p><label>Name <input required maxLength={100} autoComplete="name"
          value={name} onChange={e => setName(e.target.value)} /></label></p>
        <p><label>Email <input required type="email" maxLength={255} autoComplete="email"
          value={email} onChange={e => setEmail(e.target.value)} /></label></p>
        <p><label>Password <input required type="password" autoComplete="new-password"
          value={password} onChange={e => setPassword(e.target.value)} /></label></p>
        <button type="submit">Register</button>
      </form>
      <p role="status">{message}</p>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
