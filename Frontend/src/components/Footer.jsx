import { Mail, MapPin, Phone, MessageCircle, Share2, Send } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <Link className="brand footer-brand" to="/">Shop<span>Nest</span></Link>
          <p>Your trusted destination for modern essentials, quality picks, and everyday value.</p>
          <div className="socials"><MessageCircle /><Share2 /><Send /></div>
        </div>
        <div><h3>Shop</h3><Link to="/products">All Products</Link><Link to="/products?category=Electronics">Electronics</Link><Link to="/wishlist">Wishlist</Link></div>
        <div><h3>Customer Care</h3><Link to="/orders">My Orders</Link><Link to="/contact">Contact Us</Link><Link to="/about">About Us</Link></div>
        <div><h3>Contact</h3><p><Mail size={16} /> hello@shopnest.demo</p><p><Phone size={16} /> +91 00000 00000</p><p><MapPin size={16} /> Placeholder address</p></div>
      </div>
      <div className="footer-bottom">© 2026 ShopNest. Demo storefront.</div>
    </footer>
  )
}
