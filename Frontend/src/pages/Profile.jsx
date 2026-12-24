import { Heart, LogOut, Package } from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Profile() {
  const { user, logout, updateProfile } = useAuth()
  const navigate = useNavigate()
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState(user || { name: '', email: '', phone: '', address: '' })
  if (!user) return <div className="page-container"><div className="empty-cart"><h1>Please log in</h1><Link className="primary-button" to="/login">Login</Link></div></div>
  const save = (event) => { event.preventDefault(); updateProfile(form); setEditing(false) }
  const signOut = () => { logout(); navigate('/') }

  return <div className="page-container"><div className="page-heading"><span>Account settings</span><h1>My profile</h1></div><div className="profile-layout"><aside className="profile-menu"><div className="avatar">{form.name?.charAt(0)?.toUpperCase() || 'S'}</div><h3>{form.name}</h3><p>{form.email}</p><Link to="/orders"><Package /> My Orders</Link><Link to="/wishlist"><Heart /> Wishlist</Link><button onClick={signOut}><LogOut /> Logout</button></aside><section className="profile-content"><div className="section-heading"><div><span>Personal information</span><h2>Profile details</h2></div><button className="outline-button" onClick={() => setEditing(!editing)}>{editing ? 'Cancel' : 'Edit profile'}</button></div>{editing ? <form className="profile-form" onSubmit={save}><label>Full name<input required value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} /></label><label>Email address<input type="email" required value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} /></label><label>Phone number<input value={form.phone} onChange={(event) => setForm({ ...form, phone: event.target.value })} /></label><label>Address<textarea value={form.address} onChange={(event) => setForm({ ...form, address: event.target.value })} /></label><button className="primary-button">Save changes</button></form> : <dl className="profile-details"><div><dt>Name</dt><dd>{user.name}</dd></div><div><dt>Email</dt><dd>{user.email}</dd></div><div><dt>Phone</dt><dd>{user.phone || 'Not provided'}</dd></div><div><dt>Address</dt><dd>{user.address || 'Not provided'}</dd></div></dl>}<div className="password-section"><h2>Change password</h2><form onSubmit={(event) => { event.preventDefault(); alert('Password change submitted for demo verification.') }}><label>Current password<input type="password" required /></label><label>New password<input type="password" required /></label><button className="outline-button">Update password</button></form></div></section></div></div>
}
