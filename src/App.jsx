import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Home from './Home.jsx';
import Courses from './Courses.jsx';
import Contact from './Contact.jsx';

function App() {
  return (
    <div>
      {/* Navigation Links */}
      <nav style={{ background: '#222', padding: '10px' }}>
        <Link to="/" style={{ color: 'white', marginRight: '10px' }}>Home</Link>
        <Link to="/courses" style={{ color: 'white', marginRight: '10px' }}>Courses</Link>
        <Link to="/contact" style={{ color: 'white' }}>Contact</Link>
      </nav>

      {/* Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </div>
  );
}

export default App;
