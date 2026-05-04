import React from 'react';
import './Navbar.css';

function Navbar() {
  return (
    <div className="navbar">
      <img 
        src="https://www.dsfindia.org/wp-content/uploads/2021/04/DSF_Logo_CMYK_300ppi.png" 
        alt="DSF Logo"
        className="logo"
        style={{ height: "90px", width: "100px", marginRight: "25px" }}
      />
      <h2>Student Management System</h2>
    </div>
  );
}

export default Navbar;