import React, { useEffect, useState } from 'react'
import { fetchOrders, updateOrderStatus } from '../firebase'
import emailjs from 'emailjs-com'

export default function Admin(){
  const [password, setPassword] = useState('')
  const [loggedIn, setLoggedIn] = useState(false)
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (loggedIn) loadOrders()
  }, [loggedIn])

  async function loadOrders(){
    setLoading(true)
    try {
      const data = await fetchOrders()
      // sort by createdAt if present
      data.sort((a,b) => {
        if (!a.createdAt || !b.createdAt) return 0
        return a.createdAt.seconds ? b.createdAt.seconds - a.createdAt.seconds : 0
      })
      setOrders(data)
    } catch(e){
      console.error(e)
    } finally {
      setLoading(false)
    }
  }

  function tryLogin(e){
    e.preventDefault()
    // For demo: a simple admin password (set REACT_APP_ADMIN_PASS at deploy or replace below)
    const ADMIN_PASS = import.meta.env.VITE_ADMIN_PASS || 'admin1234'
    if (password === ADMIN_PASS) {
      setLoggedIn(true)
    } else {
      alert('Wrong password')
    }
  }

  async function changeStatus(id, newStatus, order){
    await updateOrderStatus(id, newStatus)
    // send email notification via EmailJS (optional)
    const templateParams = {
      to_name: order.name || '',
      to_email: order.email || '',
      reference: id,
      new_status: newStatus
    }
    try {
      await emailjs.send('EMAILJS_SERVICE_ID','EMAILJS_TEMPLATE_ID', templateParams,'EMAILJS_USER_ID')
    } catch(err){
      console.warn('EmailJS send failed (placeholder):', err)
    }
    await loadOrders()
  }

  if (!loggedIn) return (
    <div className="admin-login">
      <h2>Admin Login</h2>
      <form onSubmit={tryLogin} className="form">
        <label>Password<input type="password" value={password} onChange={e => setPassword(e.target.value)}/></label>
        <button className="btn" type="submit">Login</button>
      </form>
      <div className="note">This admin is intentionally simple for a free MVP. For production, secure authentication is required.</div>
    </div>
  )

  return (
    <div className="admin">
      <h2>Admin Dashboard</h2>
      <div className="admin-actions">
        <button className="btn" onClick={loadOrders}>Refresh</button>
        <button className="btn outline" onClick={() => { setLoggedIn(false); setOrders([]); }}>Logout</button>
      </div>

      {loading ? <p>Loading...</p> : (
        <table className="orders-table">
          <thead><tr><th>Reference</th><th>Name</th><th>Phone</th><th>Service</th><th>Qty</th><th>Status</th><th>File</th><th>Actions</th></tr></thead>
          <tbody>
            {orders.map(o => (
              <tr key={o.id}>
                <td>{o.reference || o.id}</td>
                <td>{o.name}</td>
                <td>{o.phone}</td>
                <td>{o.service}</td>
                <td>{o.qty}</td>
                <td>{o.status}</td>
                <td>{o.fileUrl ? <a href={o.fileUrl} target="_blank">Download</a> : '-'}</td>
                <td>
                  <button className="btn" onClick={() => changeStatus(o.id, 'Quoted', o)}>Mark Quoted</button>
                  <button className="btn" onClick={() => changeStatus(o.id, 'Confirmed', o)}>Confirm</button>
                  <a className="btn outline" href={`https://wa.me/91${o.phone}?text=Hello%20${encodeURIComponent(o.name || '')}%2C%20regarding%20your%20order%20${encodeURIComponent(o.reference || o.id)}`} target="_blank" rel="noreferrer">WhatsApp</a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}