import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/';

  const handleLogin = (e) => {
    e.preventDefault();
    const storedUser = JSON.parse(localStorage.getItem('user'));
    if (storedUser && storedUser.email === email && storedUser.password === password) {
      localStorage.setItem('userToken', 'true'); // ✅ Store login flag
      alert('✅ Login successful!');
      navigate(from); // ⬅️ Redirect to original page
    } else {
      alert('❌ Invalid credentials');
    }
  };

  return (
    <div style={containerStyle}>
      <form onSubmit={handleLogin} style={formStyle}>
        <h2 style={titleStyle}>🔐 Login</h2>
        <input
          type="email"
          placeholder="Email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={inputStyle}
        />
        <input
          type="password"
          placeholder="Password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={inputStyle}
        />
        <button type="submit" style={btnStyle}>Login</button>

        <p style={linkTextStyle}>
          Don’t have an account?{' '}
          <span style={linkStyle} onClick={() => navigate('/signup')}>
            Sign up here
          </span>
        </p>
      </form>
    </div>
  );
};

const containerStyle = {
  minHeight: '100vh',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  background: 'linear-gradient(135deg, #2a0845, #6441a5)',
};

const formStyle = {
  background: 'rgba(255,255,255,0.05)',
  padding: '40px',
  borderRadius: '20px',
  color: '#fff',
  width: '100%',
  maxWidth: '400px',
  backdropFilter: 'blur(14px)',
  border: '1px solid rgba(255,255,255,0.1)',
  boxShadow: '0 8px 20px rgba(0,0,0,0.2)',
};

const titleStyle = {
  textAlign: 'center',
  marginBottom: '30px',
};

const inputStyle = {
  width: '100%',
  padding: '12px 1px',
  marginBottom: '20px',
  borderRadius: '10px',
  border: 'none',
  background: 'rgba(255,255,255,0.1)',
  color: '#fff',
  fontSize: '15px',
  outline: 'none',
};

const btnStyle = {
  width: '100%',
  padding: '12px',
  background: 'linear-gradient(to right, #7F00FF, #E100FF)',
  color: '#fff',
  border: 'none',
  borderRadius: '10px',
  fontSize: '16px',
  fontWeight: 'bold',
  cursor: 'pointer',
};

const linkTextStyle = {
  textAlign: 'center',
  marginTop: '20px',
  color: '#ccc',
  fontSize: '14px',
};

const linkStyle = {
  color: '#fff',
  textDecoration: 'underline',
  cursor: 'pointer',
  fontWeight: 'bold',
};

export default LoginPage;