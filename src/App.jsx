import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import Services from './pages/Services'
import Booking from './pages/Booking'
import Admin from './pages/Admin'

export default function App(){
  return (
    <div className="app">
      <nav className="nav">
        <div className="brand">PrintPro</div>
        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/services">Services</Link>
          <Link to="/booking">Book / Enquiry</Link>
          <a href="/#contact">Contact</a>
          <Link to="/admin" className="admin-link">Admin</Link>
        </div>
      </nav>

      <main className="container">
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/services" element={<Services/>} />
          <Route path="/booking" element={<Booking/>} />
          <Route path="/admin" element={<Admin/>} />
        </Routes>
      </main>

      <footer className="footer" id="contact">
        <div>
          <h4>Contact Us</h4>
          <p>Phone: +91-XXXXXXXXXX</p>
          <p>Email: your@business.email</p>
          <p>WhatsApp: <a href="https://wa.me/91XXXXXXXXXX" target="_blank">Chat on WhatsApp</a></p>
        </div>
        <div>© PrintPro - Modern Printing Services</div>
      </footer>
    </div>
  )
}