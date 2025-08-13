import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import doctors from '../doctorsData'; // ✅ Import the shared doctor data

const BookingPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');

  // ✅ Redirect if not authenticated
  useEffect(() => {
    const isAuthenticated = localStorage.getItem('userToken');
    if (!isAuthenticated) {
      navigate('/login');
    }
  }, [navigate]);

  // ✅ Get the actual doctor based on the ID
  const doctor = doctors.find((doc) => doc.id.toString() === id);
  const doctorName = doctor?.name || 'Unknown Doctor';

  const handleSubmit = (e) => {
    e.preventDefault();
    const appointment = {
      doctorId: id,
      doctorName,
      name,
      date,
      time,
    };

    const existing = JSON.parse(localStorage.getItem('bookings')) || [];
    existing.push(appointment);
    localStorage.setItem('bookings', JSON.stringify(existing));

    alert('✅ Appointment Confirmed!');
    navigate('/my-bookings');
  };

  return (
    <div style={pageStyle}>
      <div style={cardStyle}>
        
       

        <h2 style={titleStyle}>Book Appointment with {doctorName}</h2>
        <form onSubmit={handleSubmit} style={{ width: '100%' }}>
          
          <label style={labelStyle}>Your Name:</label>
          <input
            type="text"
            value={name}
            required
            onChange={(e) => setName(e.target.value)}
            style={inputStyle}
          />

          <label style={labelStyle}>Appointment Date:</label>
          <input
            type="date"
            value={date}
            required
            onChange={(e) => setDate(e.target.value)}
            style={inputStyle}
          />

          <label style={labelStyle}>Appointment Time:</label>
          <input
            type="time"
            value={time}
            required
            onChange={(e) => setTime(e.target.value)}
            style={inputStyle}
          />
          
          <button type="submit" style={btnStyle}>Confirm Appointment</button>
          <Link to="/doctors" style={homeLinkStyle}> ← Back</Link>

        </form>
      </div>
    </div>
  );
};

// ✨ Styles
const pageStyle = {
  minHeight: '100vh',
  background: 'linear-gradient(135deg, #2a0845, #6441a5)',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  padding: '40px 20px',
};

const cardStyle = {
  background: 'rgba(255, 255, 255, 0.05)',
  borderRadius: '20px',
  padding: '40px',
  maxWidth: '500px',
  width: '100%',
  color: '#fff',
  backdropFilter: 'blur(14px)',
  WebkitBackdropFilter: 'blur(14px)',
  border: '1px solid rgba(255, 255, 255, 0.1)',
  boxShadow: '0 8px 20px rgba(0,0,0,0.2)',
};

const homeLinkStyle = {
  display: 'inline-block',
  marginBottom: '20px',
  padding: '8px 14px',
  background: 'transparent',
  color: '#fff',
  borderRadius: '8px',
  textDecoration: 'none',
  fontSize: '14px',
  border: '',
  transition: 'background 0.3s',
};

const titleStyle = {
  textAlign: 'center',
  marginBottom: '30px',
  fontSize: '28px',
};

const labelStyle = {
  display: 'block',
  marginBottom: '8px',
  fontWeight: '500',
  fontSize: '16px',
};

const inputStyle = {
  width: '100%',
  padding: '12px 16px',
  marginBottom: '20px',
  borderRadius: '10px',
  border: '1px solid rgba(255,255,255,0.2)',
  background: 'rgba(255,255,255,0.1)',
  color: 'white',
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
  marginTop: '10px',
};

export default BookingPage;
