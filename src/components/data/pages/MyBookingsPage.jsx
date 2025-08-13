import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [editingIndex, setEditingIndex] = useState(null);
  const [editedData, setEditedData] = useState({ name: '', date: '', time: '' });

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('bookings')) || [];
    setBookings(saved);
  }, []);

  const handleCancel = (indexToDelete) => {
    const updated = bookings.filter((_, i) => i !== indexToDelete);
    setBookings(updated);
    localStorage.setItem('bookings', JSON.stringify(updated));
    toast.error('❌ Booking Cancelled');
  };

  const handleEdit = (index) => {
    setEditingIndex(index);
    setEditedData({
      name: bookings[index].name,
      date: bookings[index].date || '',
      time: bookings[index].time,
    });
  };

  const handleEditChange = (e) => {
    setEditedData({ ...editedData, [e.target.name]: e.target.value });
  };

  const handleEditSubmit = (index) => {
    const updated = [...bookings];
    updated[index] = {
      ...updated[index],
      name: editedData.name,
      date: editedData.date,
      time: editedData.time,
    };
    setBookings(updated);
    localStorage.setItem('bookings', JSON.stringify(updated));
    toast.success('✅ Booking Updated');
    setEditingIndex(null);
  };

  const filteredBookings = bookings.filter((booking) =>
    booking.doctorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    booking.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (booking.date && booking.date.includes(searchTerm)) ||
    booking.time.includes(searchTerm)
  );

  return (
    <div style={pageStyle}>
      <h1 style={titleStyle}>📅 My Bookings</h1>

      <input
        type="text"
        placeholder="🔍 Search bookings..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={searchInputStyle}
      />

      {filteredBookings.length === 0 ? (
        <p style={{ color: '#fff' }}>No bookings found.</p>
      ) : (
        <ul style={listStyle}>
          {filteredBookings.map((booking, index) => (
            <li key={index} style={cardStyle}>
              {editingIndex === index ? (
                <>
                  <label style={labelStyle}>
                    📝 Name:
                    <input
                      type="text"
                      name="name"
                      value={editedData.name}
                      onChange={handleEditChange}
                      style={inputStyle}
                    />
                  </label>
                  <label style={labelStyle}>
                    📅 Date:
                    <input
                      type="date"
                      name="date"
                      value={editedData.date}
                      onChange={handleEditChange}
                      style={inputStyle}
                    />
                  </label>
                  <label style={labelStyle}>
                    ⏰ Time:
                    <input
                      type="time"
                      name="time"
                      value={editedData.time}
                      onChange={handleEditChange}
                      style={inputStyle}
                    />
                  </label>
                  <div style={btnGroupStyle}>
                    <button onClick={() => handleEditSubmit(index)} style={saveBtn}>💾 Save</button>
                    <button onClick={() => setEditingIndex(null)} style={cancelBtn}>❌ Cancel</button>
                  </div>
                </>
              ) : (
                <>
                  <p><strong>👨‍⚕️ Doctor:</strong> {booking.doctorName}</p>
                  <p><strong>👤 Name:</strong> {booking.name}</p>
                  <p><strong>📅 Date:</strong> {booking.date || "Not specified"}</p>
                  <p><strong>🕓 Time:</strong> {booking.time}</p>
                  <div style={btnGroupStyle}>
                    <button onClick={() => handleEdit(index)} style={editBtn}>✏️ Edit</button>
                    <button onClick={() => handleCancel(index)} style={deleteBtn}>❌ Cancel Booking</button>
                  </div>
                </>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default MyBookings;

// Styles
const pageStyle = {
  padding: '40px 20px',
  minHeight: '100vh',
  background: 'linear-gradient(135deg, #1c003b, #4b0082)',
};

const titleStyle = {
  fontSize: '32px',
  color: '#fff',
  marginBottom: '30px',
};

const searchInputStyle = {
  padding: '12px 1px',
  width: '100%',
  maxWidth: '600px',
  marginBottom: '30px',
  fontSize: '16px',
  borderRadius: '12px',
  border: '2px solid rgba(255, 255, 255, 0.2)', // subtle white border
  outline: 'none',
  background: 'transparent', // fully transparent background
  color: '#fff', // ensure text is visible
  backdropFilter: 'blur(80px)', // glass blur effect
  WebkitBackdropFilter: 'blur(20px)', // for Safari support
};


const listStyle = {
  listStyle: 'none',
  padding: 0,
};

const cardStyle = {
  background: 'rgba(255,255,255,0.05)',
  padding: '20px',
  borderRadius: '15px',
  marginBottom: '20px',
  color: '#fff',
  border: '1px solid rgba(255,255,255,0.15)',
  boxShadow: '0 6px 20px rgba(0,0,0,0.3)',
};

const labelStyle = {
  display: 'block',
  marginBottom: '12px',
  fontSize: '15px',
};

const inputStyle = {
  padding: '10px',
  borderRadius: '8px',
  border: 'none',
  width: '100%',
  marginTop: '6px',
  marginBottom: '16px',
};

const btnGroupStyle = {
  display: 'flex',
  gap: '10px',
  marginTop: '10px',
  flexWrap: 'wrap',
};

const editBtn = {
  backgroundColor: '#27ae60',
  color: '#fff',
  padding: '8px 14px',
  border: 'none',
  borderRadius: '8px',
  cursor: 'pointer',
};

const deleteBtn = {
  backgroundColor: '#e74c3c',
  color: '#fff',
  padding: '8px 14px',
  border: 'none',
  borderRadius: '8px',
  cursor: 'pointer',
};

const saveBtn = {
  backgroundColor: '#3498db',
  color: '#fff',
  padding: '8px 14px',
  border: 'none',
  borderRadius: '8px',
  cursor: 'pointer',
};

const cancelBtn = {
  backgroundColor: '#888',
  color: '#fff',
  padding: '8px 14px',
  border: 'none',
  borderRadius: '8px',
  cursor: 'pointer',
};
