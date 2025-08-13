import React from 'react';
import { useNavigate } from 'react-router-dom';
import doctors from '../doctorsData'; // ✅ import from shared file

const DoctorListPage = ({ searchTerm = '' }) => {
  const navigate = useNavigate();

  const filteredDoctors = doctors.filter(doc =>
    doc.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleBookNow = (id) => {
    navigate(`/booking/${id}`);
  };

  return (
    <div style={pageStyle}>
      <h2 style={titleStyle}>👨‍⚕️ Available Doctors</h2>
      <div style={gridStyle}>
        {filteredDoctors.map((doc) => (
          <div key={doc.id} style={cardStyle}>
            <h3>{doc.name}</h3>
            <p>{doc.specialization}</p>
            <p>{doc.experience}</p>
            <button style={btnStyle} onClick={() => handleBookNow(doc.id)}>Book Now</button>
          </div>
        ))}
      </div>
    </div>
  );
};

// [styles remain the same...]


const pageStyle = {
  padding: '40px 20px',
  background: 'linear-gradient(135deg, #2a0845, #6441a5)',
  minHeight: '100vh',
  color: '#fff',
};

const titleStyle = {
  textAlign: 'center',
  fontSize: '32px',
  marginBottom: '30px',
};

const gridStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
  gap: '20px',
};

const cardStyle = {
  background: 'rgba(255,255,255,0.05)',
  borderRadius: '20px',
  padding: '20px',
  textAlign: 'center',
  backdropFilter: 'blur(10px)',
  border: '1px solid rgba(255,255,255,0.1)',
};

const btnStyle = {
  marginTop: '10px',
  padding: '10px 20px',
  borderRadius: '25px',
  background: 'linear-gradient(to right, #7F00FF, #E100FF)',
  color: '#fff',
  border: 'none',
  cursor: 'pointer',
};

export default DoctorListPage;
