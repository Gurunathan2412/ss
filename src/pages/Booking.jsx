import React, { useState } from 'react'
import { addOrder } from '../firebase'
import emailjs from 'emailjs-com'
import { v4 as uuidv4 } from 'uuid'

export default function Booking(){
  const [form, setForm] = useState({ name:'', phone:'', email:'', service:'Visiting Cards', qty: '100', notes:'' })
  const [file, setFile] = useState(null)
  const [status, setStatus] = useState(null)

  function handleChange(e){
    setForm(prev => ({...prev, [e.target.name]: e.target.value}))
  }

  async function handleSubmit(e){
    e.preventDefault()
    setStatus('Submitting...')
    try {
      const orderRef = await addOrder({...form, reference: 'ORD-' + uuidv4().slice(0,8)}, file)
      // send confirmation email using EmailJS (requires setup)
      const templateParams = {
        to_name: form.name,
        to_email: form.email,
        reference: orderRef.id,
        service: form.service,
        qty: form.qty
      }
      // Note: Replace the EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, EMAILJS_USER_ID in .env or directly below
      try {
        await emailjs.send('EMAILJS_SERVICE_ID','EMAILJS_TEMPLATE_ID', templateParams,'EMAILJS_USER_ID')
      } catch(err){
        console.warn('EmailJS send failed (placeholder):', err)
      }
      setStatus('Submitted — we will contact you soon.')
      setForm({ name:'', phone:'', email:'', service:'Visiting Cards', qty: '100', notes:'' })
      setFile(null)
    } catch(err){
      console.error(err)
      setStatus('Failed to submit — try again.')
    }
  }

  return (
    <div className="booking">
      <h2>Book a Service / Request a Quote</h2>
      <form onSubmit={handleSubmit} className="form">
        <label>Name<input name="name" value={form.name} onChange={handleChange} required/></label>
        <label>Phone<input name="phone" value={form.phone} onChange={handleChange} required/></label>
        <label>Email<input name="email" value={form.email} onChange={handleChange} required/></label>
        <label>Service
          <select name="service" value={form.service} onChange={handleChange}>
            <option>Visiting Cards</option>
            <option>Banners (Flex)</option>
            <option>Brochures & Flyers</option>
            <option>ID Cards</option>
            <option>Stickers & Labels</option>
          </select>
        </label>
        <label>Quantity<input name="qty" value={form.qty} onChange={handleChange} required/></label>
        <label>Upload File (optional)
          <input type="file" onChange={e => setFile(e.target.files[0])} />
        </label>
        <label>Notes<textarea name="notes" value={form.notes} onChange={handleChange}></textarea></label>
        <div className="form-row">
          <button type="submit" className="btn">Submit</button>
          <button type="reset" className="btn outline" onClick={() => {setForm({ name:'', phone:'', email:'', service:'Visiting Cards', qty: '100', notes:''}); setFile(null); setStatus(null);}}>Reset</button>
        </div>
      </form>
      {status && <div className="status">{status}</div>}
      <div className="note">
        <strong>Note:</strong> After you submit, you'll receive a confirmation email (if EmailJS is configured). We'll contact you for negotiation and confirmation.
      </div>
    </div>
  )
}