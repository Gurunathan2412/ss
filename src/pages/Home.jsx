import React from 'react'
import { Link } from 'react-router-dom'

export default function Home(){
  return (
    <div className="home">
      <header className="hero">
        <div>
          <h1>PrintPro — Professional Printing, Fast & Reliable</h1>
          <p>Visiting cards, banners, flex, brochures, ID cards, flyers and more. Quality materials and fast turnaround.</p>
          <div className="cta-row">
            <Link to="/services" className="btn">View Services</Link>
            <Link to="/booking" className="btn outline">Book / Enquiry</Link>
          </div>
        </div>
        <img src="/hero-placeholder.jpg" alt="printing" className="hero-img"/>
      </header>

      <section className="features">
        <div className="card">
          <h3>Fast Turnaround</h3>
          <p>Get same-day or next-day delivery for many items depending on quantity.</p>
        </div>
        <div className="card">
          <h3>Quality Materials</h3>
          <p>We use industry-standard cardstock, vinyl, and lamination for professional results.</p>
        </div>
        <div className="card">
          <h3>Custom Design</h3>
          <p>We accept your ready-to-print files or help with simple design edits.</p>
        </div>
      </section>

      <section className="portfolio">
        <h2>Portfolio</h2>
        <p>Examples of recent work.</p>
        <div className="grid">
          <div className="thumb">Visiting Card</div>
          <div className="thumb">Banner</div>
          <div className="thumb">Brochure</div>
          <div className="thumb">ID Card</div>
        </div>
      </section>
    </div>
  )
}