import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const SignupPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/';

  const handleSignup = (e) => {
    e.preventDefault();
    localStorage.setItem('user', JSON.stringify({ email, password }));
    localStorage.setItem('userToken', 'true'); // ✅ Store login flag
    alert('✅ Signup successful!');
    navigate(from); // ⬅️ Redirect to original page
  };

  return (
    <div style={containerStyle}>
      <form onSubmit={handleSignup} style={formStyle}>
        <h2 style={titleStyle}>📝 Sign Up</h2>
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
        <button type="submit" style={btnStyle}>Sign Up</button>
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
  background: 'linear-gradient(to right, #4CAF50, #00b894)',
  color: '#fff',
  border: 'none',
  borderRadius: '15px',
  fontSize: '16px',
  fontWeight: 'bold',
  cursor: 'pointer',
};

export default SignupPage;