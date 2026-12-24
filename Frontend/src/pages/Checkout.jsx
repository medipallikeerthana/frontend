import { CreditCard, Landmark, Truck } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'

export default function Checkout() {
  const { cart, subtotal, clearCart } = useCart()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [payment, setPayment] = useState('cod')
  const [error, setError] = useState('')
  const [form, setForm] = useState({ name: user?.name || '', email: user?.email || '', phone: user?.phone || '', street: '', city: '', state: '', pin: '' })
  const delivery = subtotal >= 999 ? 0 : 79
  const total = subtotal + delivery

  if (!cart.length) return <div className="page-container"><div className="empty-state"><h1>No items to checkout</h1></div></div>

  const placeOrder = (event) => {
    event.preventDefault()
    if (!Object.values(form).every((value) => value.trim())) return setError('Please complete all delivery fields.')
    if (!/^\d{6}$/.test(form.pin)) return setError('Enter a valid 6-digit PIN code.')
    const order = {
      id: `SN${Date.now().toString().slice(-8)}`,
      date: new Date().toLocaleDateString('en-IN'),
      items: cart,
      total,
      address: form,
      payment: payment === 'cod' ? 'Cash on Delivery' : payment === 'upi' ? 'UPI (Demo)' : 'Card (Demo)',
      status: 'Order Placed',
    }
    const orders = JSON.parse(localStorage.getItem('shopnest-orders')) || []
    localStorage.setItem('shopnest-orders', JSON.stringify([order, ...orders]))
    clearCart()
    navigate('/order-success', { state: { order } })
  }

  const setField = (key, value) => setForm((current) => ({ ...current, [key]: value }))

  return <div className="page-container"><div className="page-heading"><span>Secure checkout</span><h1>Complete your order</h1></div>
    <form className="checkout-layout" onSubmit={placeOrder}>
      <div className="checkout-main">
        {error && <div className="form-error">{error}</div>}
        <section className="checkout-section"><h2><Truck /> Delivery information</h2><div className="form-grid">
          <label>Full name<input required value={form.name} onChange={(event) => setField('name', event.target.value)} /></label>
          <label>Email address<input type="email" required value={form.email} onChange={(event) => setField('email', event.target.value)} /></label>
          <label>Phone number<input type="tel" required value={form.phone} onChange={(event) => setField('phone', event.target.value)} /></label>
          <label>House number and street<input required value={form.street} onChange={(event) => setField('street', event.target.value)} /></label>
          <label>City<input required value={form.city} onChange={(event) => setField('city', event.target.value)} /></label>
          <label>State<input required value={form.state} onChange={(event) => setField('state', event.target.value)} /></label>
          <label>PIN code<input required inputMode="numeric" value={form.pin} onChange={(event) => setField('pin', event.target.value)} /></label>
        </div></section>
        <section className="checkout-section"><h2><CreditCard /> Payment method</h2><div className="payment-options">
          <label className={payment === 'cod' ? 'selected' : ''}><input type="radio" name="payment" checked={payment === 'cod'} onChange={() => setPayment('cod')} /><Landmark /><span><strong>Cash on Delivery</strong><small>Pay when your order arrives</small></span></label>
          <label className={payment === 'upi' ? 'selected' : ''}><input type="radio" name="payment" checked={payment === 'upi'} onChange={() => setPayment('upi')} /><CreditCard /><span><strong>UPI</strong><small>Demo interface only</small></span></label>
          <label className={payment === 'card' ? 'selected' : ''}><input type="radio" name="payment" checked={payment === 'card'} onChange={() => setPayment('card')} /><CreditCard /><span><strong>Debit / Credit Card</strong><small>Demo interface only</small></span></label>
        </div>{payment === 'upi' && <label className="demo-input">UPI ID (demo)<input placeholder="name@upi" /></label>}{payment === 'card' && <div className="demo-card-fields"><label>Name on card<input placeholder="Demo only" /></label><label>Card number<input inputMode="numeric" placeholder="Do not enter real details" /></label></div>}</section>
      </div>
      <aside className="order-summary"><h2>Order summary</h2>{cart.map((item) => <div className="summary-product" key={item.id}><img src={item.image} alt="" /><span><strong>{item.name}</strong><small>Qty: {item.quantity}</small></span><b>₹{(item.price * item.quantity).toLocaleString('en-IN')}</b></div>)}<dl><div><dt>Subtotal</dt><dd>₹{subtotal.toLocaleString('en-IN')}</dd></div><div><dt>Delivery</dt><dd>{delivery ? `₹${delivery}` : 'Free'}</dd></div><div className="summary-total"><dt>Total</dt><dd>₹{total.toLocaleString('en-IN')}</dd></div></dl><button className="checkout-button">Place demo order</button></aside>
    </form>
  </div>
}
