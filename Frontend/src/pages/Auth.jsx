import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Eye, EyeOff } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

export function Login() {
  const [form, setForm] = useState({ email: '', password: '' })
  const [show, setShow] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const { login } = useAuth()
  const submit = (event) => {
    event.preventDefault()
    if (!form.email.includes('@') || form.password.length < 6) {
      setError('Enter a valid email and a password of at least 6 characters.')
      return
    }
    login({ name: form.email.split('@')[0], email: form.email, phone: '', address: '' })
    navigate('/profile')
  }
  return <AuthCard title="Welcome back" subtitle="Sign in to continue shopping">
    <form className="auth-form" onSubmit={submit}>
      {error && <div className="form-error">{error}</div>}
      <label>Email address<input type="email" required value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} /></label>
      <label>Password<div className="password-field"><input type={show ? 'text' : 'password'} required value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} /><button type="button" onClick={() => setShow(!show)}>{show ? <EyeOff /> : <Eye />}</button></div></label>
      <div className="auth-options"><label><input type="checkbox" /> Remember me</label><Link to="/forgot-password">Forgot password?</Link></div>
      <button className="auth-button">Login</button>
      <p className="auth-switch">New to ShopNest? <Link to="/register">Create an account</Link></p>
    </form>
  </AuthCard>
}

export function Register() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirm: '', terms: false })
  const [show, setShow] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const { login } = useAuth()
  const submit = (event) => {
    event.preventDefault()
    if (form.password.length < 6) return setError('Password must contain at least 6 characters.')
    if (form.password !== form.confirm) return setError('Passwords do not match.')
    if (!form.terms) return setError('Please accept the terms and conditions.')
    login({ name: form.name, email: form.email, phone: form.phone, address: '' })
    navigate('/profile')
  }
  return <AuthCard title="Create your account" subtitle="Join ShopNest for a smoother shopping experience">
    <form className="auth-form" onSubmit={submit}>
      {error && <div className="form-error">{error}</div>}
      <label>Full name<input required value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} /></label>
      <label>Email address<input type="email" required value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} /></label>
      <label>Phone number<input type="tel" required value={form.phone} onChange={(event) => setForm({ ...form, phone: event.target.value })} /></label>
      <label>Password<div className="password-field"><input type={show ? 'text' : 'password'} required value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} /><button type="button" onClick={() => setShow(!show)}>{show ? <EyeOff /> : <Eye />}</button></div></label>
      <label>Confirm password<input type={show ? 'text' : 'password'} required value={form.confirm} onChange={(event) => setForm({ ...form, confirm: event.target.value })} /></label>
      <label className="terms"><input type="checkbox" checked={form.terms} onChange={(event) => setForm({ ...form, terms: event.target.checked })} /> I agree to the terms and conditions</label>
      <button className="auth-button">Create account</button>
      <p className="auth-switch">Already have an account? <Link to="/login">Login</Link></p>
    </form>
  </AuthCard>
}

export function ForgotPassword() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)
  return <AuthCard title="Forgot password" subtitle="Enter your email to receive a demo reset link">
    {sent ? <div className="success-message"><h3>Reset link sent</h3><p>If an account exists for {email}, a reset link would be sent.</p><Link className="auth-button" to="/login">Back to login</Link></div> :
      <form className="auth-form" onSubmit={(event) => { event.preventDefault(); setSent(true) }}><label>Email address<input type="email" required value={email} onChange={(event) => setEmail(event.target.value)} /></label><button className="auth-button">Send reset link</button><p className="auth-switch"><Link to="/login">Back to login</Link></p></form>}
  </AuthCard>
}

function AuthCard({ title, subtitle, children }) {
  return <div className="auth-page"><div className="auth-card"><Link className="brand" to="/">Shop<span>Nest</span></Link><h1>{title}</h1><p>{subtitle}</p>{children}</div></div>
}
