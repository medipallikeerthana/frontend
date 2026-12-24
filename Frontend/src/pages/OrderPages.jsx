import { CheckCircle, Package, Truck } from 'lucide-react'
import { Link, useLocation, useParams } from 'react-router-dom'

export function OrderSuccess() {
  const order = useLocation().state?.order
  if (!order) return <div className="page-container"><div className="success-page"><h1>Order placed</h1><Link className="primary-button" to="/orders">View my orders</Link></div></div>
  return <div className="page-container"><div className="success-page"><CheckCircle /><span>Thank you for your order</span><h1>Order successful!</h1><p>Your demo order <strong>{order.id}</strong> has been placed.</p><div className="success-details"><div><small>Order date</small><strong>{order.date}</strong></div><div><small>Total</small><strong>₹{order.total.toLocaleString('en-IN')}</strong></div><div><small>Payment</small><strong>{order.payment}</strong></div></div><div className="success-actions"><Link className="outline-button" to="/products">Continue shopping</Link><Link className="primary-button" to="/orders">View my orders</Link></div></div></div>
}

export function MyOrders() {
  const orders = JSON.parse(localStorage.getItem('shopnest-orders')) || []
  if (!orders.length) return <div className="page-container"><div className="empty-cart"><Package /><h1>No orders yet</h1><Link className="primary-button" to="/products">Start shopping</Link></div></div>
  return <div className="page-container"><div className="page-heading"><span>Purchase history</span><h1>My orders</h1></div><div className="orders-list">{orders.map((order) => <article className="order-card" key={order.id}><div className="order-card-header"><div><small>Order ID</small><strong>{order.id}</strong></div><div><small>Placed</small><strong>{order.date}</strong></div><span className="status">{order.status}</span></div><div className="order-card-body">{order.items.map((item) => <div className="order-product" key={item.id}><img src={item.image} alt="" /><span><strong>{item.name}</strong><small>Qty: {item.quantity}</small></span></div>)}</div><div className="order-card-footer"><strong>₹{order.total.toLocaleString('en-IN')}</strong><Link className="outline-button" to={`/orders/${order.id}`}>View details</Link></div></article>)}</div></div>
}

export function OrderDetails() {
  const { id } = useParams()
  const order = (JSON.parse(localStorage.getItem('shopnest-orders')) || []).find((item) => item.id === id)
  if (!order) return <div className="page-container"><div className="empty-state"><h1>Order not found</h1></div></div>
  const steps = ['Order Placed', 'Processing', 'Shipped', 'Out for Delivery', 'Delivered']
  return <div className="page-container"><div className="page-heading"><span>Order tracking</span><h1>{order.id}</h1></div><div className="tracking-layout"><section className="tracking-main"><h2>Order progress</h2><div className="tracking"><div className="track-line"></div>{steps.map((step, index) => <div className={index === 0 ? 'track-step active' : 'track-step'} key={step}><span>{index === 0 ? <CheckCircle /> : <Truck />}</span><strong>{step}</strong></div>)}</div><h2>Items</h2>{order.items.map((item) => <div className="summary-product" key={item.id}><img src={item.image} alt="" /><span><strong>{item.name}</strong><small>Qty: {item.quantity}</small></span><b>₹{(item.price * item.quantity).toLocaleString('en-IN')}</b></div>)}</section><aside className="order-summary"><h2>Order information</h2><dl><div><dt>Date</dt><dd>{order.date}</dd></div><div><dt>Status</dt><dd>{order.status}</dd></div><div><dt>Payment</dt><dd>{order.payment}</dd></div><div><dt>Estimated delivery</dt><dd>{new Date(Date.now() + 4 * 86400000).toLocaleDateString('en-IN')}</dd></div><div className="summary-total"><dt>Total</dt><dd>₹{order.total.toLocaleString('en-IN')}</dd></div></dl><h3>Delivery address</h3><p>{order.address.name}<br />{order.address.street}<br />{order.address.city}, {order.address.state} {order.address.pin}</p></aside></div></div>
}
