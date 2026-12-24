import { BarChart3, Boxes, Package, Users, Edit, Trash2, Plus } from 'lucide-react'
import { useState } from 'react'
import { products as initialProducts } from '../data/products'

export default function Admin() {
  const [tab, setTab] = useState('dashboard')
  const [products, setProducts] = useState(() => JSON.parse(localStorage.getItem('shopnest-products')) || initialProducts)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState({ name: '', category: 'Electronics', price: '', stock: '', description: '', image: '' })
  const orders = JSON.parse(localStorage.getItem('shopnest-orders')) || []

  const saveProduct = (event) => {
    event.preventDefault()
    const product = {
      ...form,
      id: editing?.id || Date.now(),
      price: Number(form.price),
      originalPrice: Math.round(Number(form.price) * 1.4),
      stock: Number(form.stock),
      rating: editing?.rating || 4.5,
      reviews: editing?.reviews || 0,
      features: editing?.features || ['New demo product'],
      specifications: editing?.specifications || { Brand: 'ShopNest', Warranty: '1 year' },
      image: form.image || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=85',
    }
    const next = editing ? products.map((item) => item.id === editing.id ? product : item) : [...products, product]
    setProducts(next)
    localStorage.setItem('shopnest-products', JSON.stringify(next))
    setEditing(null)
    setForm({ name: '', category: 'Electronics', price: '', stock: '', description: '', image: '' })
  }
  const editProduct = (product) => { setEditing(product); setForm({ name: product.name, category: product.category, price: product.price, stock: product.stock, description: product.description, image: product.image }); setTab('products') }
  const deleteProduct = (id) => { const next = products.filter((item) => item.id !== id); setProducts(next); localStorage.setItem('shopnest-products', JSON.stringify(next)) }

  return <div className="admin-layout"><aside className="admin-sidebar"><div className="brand">Shop<span>Nest</span></div><nav><button className={tab === 'dashboard' ? 'active' : ''} onClick={() => setTab('dashboard')}><BarChart3 /> Dashboard</button><button className={tab === 'products' ? 'active' : ''} onClick={() => setTab('products')}><Boxes /> Products</button><button className={tab === 'orders' ? 'active' : ''} onClick={() => setTab('orders')}><Package /> Orders</button><button className={tab === 'customers' ? 'active' : ''} onClick={() => setTab('customers')}><Users /> Customers</button></nav></aside><main className="admin-main"><header><div><span>Administration</span><h1>{tab === 'dashboard' ? 'Dashboard overview' : tab.charAt(0).toUpperCase() + tab.slice(1)}</h1></div></header>
    {tab === 'dashboard' && <><div className="stat-grid"><div><span>Total products</span><strong>{products.length}</strong></div><div><span>Total orders</span><strong>{orders.length}</strong></div><div><span>Total customers</span><strong>{JSON.parse(localStorage.getItem('shopnest-user')) ? 1 : 0}</strong></div><div><span>Demo revenue</span><strong>₹{orders.reduce((sum, order) => sum + order.total, 0).toLocaleString('en-IN')}</strong></div></div><section className="admin-table-section"><h2>Recent orders</h2>{orders.length ? <table><thead><tr><th>Order</th><th>Date</th><th>Status</th><th>Total</th></tr></thead><tbody>{orders.slice(0, 5).map((order) => <tr key={order.id}><td>{order.id}</td><td>{order.date}</td><td>{order.status}</td><td>₹{order.total}</td></tr>)}</tbody></table> : <p className="muted">No demo orders have been placed.</p>}</section></>}
    {tab === 'products' && <section className="admin-table-section"><div className="admin-section-header"><h2>Product management</h2><button className="primary-button" onClick={() => { setEditing(null); setForm({ name: '', category: 'Electronics', price: '', stock: '', description: '', image: '' }) }}><Plus /> New product</button></div><form className="admin-product-form" onSubmit={saveProduct}><input required placeholder="Product name" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} /><select value={form.category} onChange={(event) => setForm({ ...form, category: event.target.value })}><option>Electronics</option><option>Accessories</option><option>Fitness</option><option>Home</option></select><input required type="number" placeholder="Price" value={form.price} onChange={(event) => setForm({ ...form, price: event.target.value })} /><input required type="number" placeholder="Stock" value={form.stock} onChange={(event) => setForm({ ...form, stock: event.target.value })} /><input placeholder="Image URL" value={form.image} onChange={(event) => setForm({ ...form, image: event.target.value })} /><textarea placeholder="Description" value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} /><button className="primary-button">{editing ? 'Save changes' : 'Add product'}</button></form><table><thead><tr><th>Product</th><th>Category</th><th>Price</th><th>Stock</th><th>Actions</th></tr></thead><tbody>{products.map((product) => <tr key={product.id}><td><img src={product.image} alt="" /> {product.name}</td><td>{product.category}</td><td>₹{product.price}</td><td>{product.stock}</td><td><button onClick={() => editProduct(product)}><Edit /></button><button onClick={() => deleteProduct(product.id)}><Trash2 /></button></td></tr>)}</tbody></table></section>}
    {tab === 'orders' && <section className="admin-table-section"><h2>Order management</h2>{orders.length ? <table><thead><tr><th>Order</th><th>Customer</th><th>Total</th><th>Status</th></tr></thead><tbody>{orders.map((order) => <tr key={order.id}><td>{order.id}</td><td>{order.address.name}</td><td>₹{order.total}</td><td><select defaultValue={order.status} onChange={(event) => { order.status = event.target.value; localStorage.setItem('shopnest-orders', JSON.stringify(orders)); setTab('dashboard'); setTab('orders') }}><option>Order Placed</option><option>Processing</option><option>Shipped</option><option>Out for Delivery</option><option>Delivered</option><option>Cancelled</option></select></td></tr>)}</tbody></table> : <p className="muted">No orders available.</p>}</section>}
    {tab === 'customers' && <section className="admin-table-section"><h2>Customer management</h2><table><thead><tr><th>Customer</th><th>Email</th><th>Status</th></tr></thead><tbody>{(() => { const user = JSON.parse(localStorage.getItem('shopnest-user')); return user ? <tr><td>{user.name}</td><td>{user.email}</td><td>Active</td></tr> : <tr><td colSpan="3">No registered demo customers</td></tr> })()}</tbody></table></section>}
  </main></div>
}
