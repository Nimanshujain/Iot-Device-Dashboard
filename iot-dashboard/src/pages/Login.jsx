import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../App.css'

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError('All fields are required');
      return;
    }
    if (email === 'admin@example.com' && password === 'password123') {
      localStorage.setItem('loggedIn', true);
      navigate('/dashboard');
    } else {
      setError('Invalid credentials');
    }
  };

  return (
    <div className="login-container">
      <h2>IoT Dashboard Login</h2>
      <form onSubmit={handleSubmit} autoComplete="off"> {/* Form autocomplete off */}
        <input
          type="email"
          placeholder="Email"
          autoComplete="off"         
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          autoComplete="new-password"  
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit">Login</button>
        {error && <p className="error">{error}</p>}
      </form>
    </div>
  );
};

export default Login;
