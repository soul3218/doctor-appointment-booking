import React, { useState } from 'react';
import './App.css';

import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'; // ⬅️ Added Navigate
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import HomePage from './components/data/pages/HomePage';
import DoctorListPage from './components/data/pages/DoctorListPage';
import BookingPage from './components/data/pages/BookingPage';
import MyBookings from './components/data/pages/MyBookingsPage';
import LoginPage from './components/data/pages/LoginPage';
import SignupPage from './components/data/pages/SignupPage';
import Navbar from './components/Navbar';

const App = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const isAuthenticated = localStorage.getItem('userToken'); // ⬅️ Check login status

  return (
    <Router>
      <Navbar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/doctors" element={<DoctorListPage searchTerm={searchTerm} />} />
        <Route path="/my-bookings" element={<MyBookings searchTerm={searchTerm} />} />

        {/* ✅ Protected Booking Route */}
        <Route
          path="/booking/:id"
          element={isAuthenticated ? <BookingPage /> : <Navigate to="/login" />}
        />

        {/* ✅ Auth Routes */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
      </Routes>

      {/* ✅ Toast container */}
      <ToastContainer position="top-right" autoClose={2000} />
    </Router>
  );
};

export default App;