import React from 'react'

const SERVICES = [
  { id: 'vc', title: 'Visiting Cards', desc: 'Single/double sided, matte/gloss lamination', priceRange: '₹300 - ₹2000' },
  { id: 'banner', title: 'Outdoor Banners (Flex)', desc: 'All sizes, eyelets, weatherproof', priceRange: '₹200 - ₹3000' },
  { id: 'brochure', title: 'Brochures & Flyers', desc: 'Tri-fold, bi-fold, multi-page', priceRange: '₹200 - ₹2500' },
  { id: 'id', title: 'ID Cards', desc: 'PVC/laminated ID cards with lanyard', priceRange: '₹100 - ₹1000' },
  { id: 'sticker', title: 'Stickers & Labels', desc: 'Vinyl stickers, custom shapes', priceRange: '₹100 - ₹2000' },
]

export default function Services(){
  return (
    <div>
      <h2>Our Services</h2>
      <p>Choose a service and get a quote or book directly.</p>
      <div className="services-grid">
        {SERVICES.map(s => (
          <div key={s.id} className="service-card">
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
            <p className="price">{s.priceRange}</p>
          </div>
        ))}
      </div>
    </div>
  )
}