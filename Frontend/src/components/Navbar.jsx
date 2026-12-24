import { Heart, Menu, Search, ShoppingCart, User, X } from 'lucide-react'
import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  const { count } = useCart()
  const { wishlist } = useWishlist()
  const { user } = useAuth()

  const search = (event) => {
    event.preventDefault()
    navigate(`/products${query.trim() ? `?search=${encodeURIComponent(query.trim())}` : ''}`)
  }

  return (
    <header className="navbar">
      <div className="nav-main">
        <Link className="brand" to="/">Shop<span>Nest</span></Link>
        <button className="menu-button" type="button" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X /> : <Menu />}
        </button>
        <form className="search-form" onSubmit={search}>
          <Search size={18} />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search products" />
          <button type="submit">Search</button>
        </form>
        <div className="nav-actions">
          <Link className="icon-button" to="/wishlist" aria-label="Wishlist"><Heart /><b>{wishlist.length}</b></Link>
          <Link className="icon-button" to="/cart" aria-label="Cart"><ShoppingCart /><b>{count}</b></Link>
          {user ? (
            <Link className="account-button" to="/profile"><User size={18} /><span>{user.name.split(' ')[0]}</span></Link>
          ) : (
            <Link className="account-button" to="/login"><User size={18} /><span>Login</span></Link>
          )}
        </div>
      </div>
      <nav className={open ? 'nav-links open' : 'nav-links'}>
        <NavLink to="/" onClick={() => setOpen(false)}>Home</NavLink>
        <NavLink to="/products" onClick={() => setOpen(false)}>Products</NavLink>
        <NavLink to="/products?category=Electronics" onClick={() => setOpen(false)}>Categories</NavLink>
        <NavLink to="/about" onClick={() => setOpen(false)}>About</NavLink>
        <NavLink to="/contact" onClick={() => setOpen(false)}>Contact</NavLink>
        <Link className="admin-link" to="/admin" onClick={() => setOpen(false)}>Admin</Link>
      </nav>
    </header>
  )
}
