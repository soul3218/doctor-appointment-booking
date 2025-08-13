import React from 'react';
import { Link } from 'react-router-dom';

const DoctorCard = ({ doctor }) => {
  return (
    <div style={{
      border: '1px solid #ccc',
      padding: '16px',
      marginBottom: '12px',
      borderRadius: '8px'
    }}>
      <h2>{doctor.name}</h2>
      <p><strong>Specialty:</strong> {doctor.specialty}</p>
      <p><strong>Location:</strong> {doctor.location}</p>
      <p style={{ color: doctor.available ? 'green' : 'red' }}>
        {doctor.available ? 'Available' : 'Not Available'}
      </p>
      {doctor.available && (
        <Link to={`/booking/${doctor.id}`}>
          <button>Book Appointment</button>
        </Link>
      )}
    </div>
  );
};

export default DoctorCard;
