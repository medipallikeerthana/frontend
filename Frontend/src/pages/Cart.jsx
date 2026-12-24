import { Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function Cart() {
  const { cart, updateQuantity, removeFromCart, subtotal } = useCart()
  const [coupon, setCoupon] = useState('')
  const [discount, setDiscount] = useState(0)
  const [message, setMessage] = useState('')
  const delivery = subtotal >= 999 || subtotal === 0 ? 0 : 79

  const applyCoupon = () => {
    if (coupon.trim().toUpperCase() === 'SHOP20') {
      setDiscount(Math.round(subtotal * 0.2))
      setMessage('Coupon applied successfully.')
    } else {
      setDiscount(0)
      setMessage('Try SHOP20 for 20% off.')
    }
  }

  if (!cart.length) return <div className="page-container"><div className="empty-cart"><ShoppingBag /><h1>Your cart is empty</h1><p>Discover products and add something you love.</p><Link className="primary-button" to="/products">Continue shopping</Link></div></div>

  return (
    <div className="page-container">
      <div className="page-heading"><span>Review your items</span><h1>Shopping cart</h1></div>
      <div className="cart-layout">
        <div className="cart-items">
          {cart.map((item) => <article className="cart-item" key={item.id}>
            <Link to={`/products/${item.id}`}><img src={item.image} alt={item.name} /></Link>
            <div className="cart-item-info"><Link to={`/products/${item.id}`}><h3>{item.name}</h3></Link><p>{item.category}</p><strong>₹{item.price.toLocaleString('en-IN')}</strong></div>
            <div className="quantity-control"><button onClick={() => updateQuantity(item.id, item.quantity - 1)}><Minus /></button><b>{item.quantity}</b><button onClick={() => updateQuantity(item.id, item.quantity + 1)}><Plus /></button></div>
            <button className="remove-button" onClick={() => removeFromCart(item.id)} aria-label="Remove"><Trash2 /></button>
          </article>)}
        </div>
        <aside className="order-summary">
          <h2>Order summary</h2>
          <div className="coupon-row"><input value={coupon} onChange={(event) => setCoupon(event.target.value)} placeholder="Coupon code" /><button onClick={applyCoupon}>Apply</button></div>
          {message && <p className="form-message">{message}</p>}
          <dl><div><dt>Subtotal</dt><dd>₹{subtotal.toLocaleString('en-IN')}</dd></div><div><dt>Delivery</dt><dd>{delivery ? `₹${delivery}` : 'Free'}</dd></div><div><dt>Discount</dt><dd>-₹{discount.toLocaleString('en-IN')}</dd></div><div className="summary-total"><dt>Total</dt><dd>₹{Math.max(0, subtotal + delivery - discount).toLocaleString('en-IN')}</dd></div></dl>
          <Link className="checkout-button" to="/checkout">Proceed to checkout</Link>
          <Link className="continue-link" to="/products">Continue shopping</Link>
        </aside>
      </div>
    </div>
  )
}
