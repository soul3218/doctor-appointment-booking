import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const Navbar = ({ searchTerm, setSearchTerm }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  const location = useLocation();
  const navigate = useNavigate();

  // 👇 Pages where only "Back" should appear
  const showBackOnly = ['/doctors', '/my-bookings', '/login', '/signup'];

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleBack = () => navigate(-1); // go back to previous page

  // 👇 If route matches specific pages, show only back button
  if (isMobile && showBackOnly.includes(location.pathname)) {
    return (
      <nav style={styles.navbar}>
        <button style={styles.backButton} onClick={handleBack}>← Back</button>
      </nav>
    );
  }

  // 👇 Full navbar for home or desktop
  return (
    <nav style={styles.navbar}>
      {/* Logo */}
      <div style={styles.logo}>🩺DocMeet</div>

      {/* Search Bar */}
      {!isMobile && (
        <div style={styles.searchWrapper}>
          <input
            type="text"
            placeholder="🔍 Search doctors..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={styles.search}
          />
        </div>
      )}

      {/* Hamburger icon */}
      {isMobile && (
        <div style={styles.hamburger} onClick={() => setMenuOpen(prev => !prev)}>
          ☰
        </div>
      )}

      {/* Links */}
      {(menuOpen || !isMobile) && (
        <div style={{ ...styles.links, ...(isMobile ? styles.mobileMenu : {}) }}>
          <Link to="/" style={linkStyle}>Home</Link>
          <Link to="/doctors" style={linkStyle}>Doctors</Link>
          <Link to="/my-bookings" style={linkStyle}>Bookings</Link>
          <Link to="/login" style={linkStyle}>Login</Link>
          <Link to="/signup" style={linkStyle}>Sign Up</Link>
        </div>
      )}
    </nav>
  );
};

// Styles
const styles = {
  navbar: {
    backdropFilter: 'blur(16px)',
    WebkitBackdropFilter: 'blur(14px)',
    background: 'rgba(42, 8, 69, 0.6)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    borderRadius: '30px',
    padding: '8px 18px',
    margin: '20px auto',
    width: '90%',
    maxWidth: '1000px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    color: '#fff',
    fontFamily: 'Arial, sans-serif',
    position: 'relative',
    flexWrap: 'wrap',
  },
  logo: {
    fontWeight: 'bold',
    fontSize: '20px',
  },
  hamburger: {
    fontSize: '26px',
    cursor: 'pointer',
    color: '#fff',
  },
  searchWrapper: {
    flex: 1,
    display: 'flex',
    justifyContent: 'center',
  },
  search: {
    padding: '8px 15px',
    borderRadius: '20px',
    border: '1px solid rgba(255,255,255,0.2)',
    background: 'rgba(255,255,255,0.1)',
    color: 'white',
    outline: 'none',
    width: '60%',
    maxWidth: '300px',
    fontSize: '14px',
  },
  links: {
    display: 'flex',
    gap: '20px',
    alignItems: 'center',
  },
  mobileMenu: {
    flexDirection: 'column',
    background: 'rgba(20, 0, 40, 0.9)',
    padding: '15px',
    borderRadius: '12px',
    width: '100%',
    marginTop: '10px',
    textAlign: 'center',
    gap: '15px',
  },
  backButton: {
    background: 'transparent',
    color: '#fff',
    fontSize: '16px',
    border: 'none',
    cursor: 'pointer',
  }
};

const linkStyle = {
  color: '#fff',
  textDecoration: 'none',
  fontWeight: '500',
};

export default Navbar;
