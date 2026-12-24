import { Heart, ShoppingCart, Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'

export default function ProductCard({ product }) {
  const { addToCart } = useCart()
  const { toggleWishlist, isWishlisted } = useWishlist()
  const discount = Math.round((1 - product.price / product.originalPrice) * 100)

  return (
    <article className="product-card">
      <div className="product-image">
        <span className="discount">{discount}% OFF</span>
        <button className={isWishlisted(product.id) ? 'wish active' : 'wish'} onClick={() => toggleWishlist(product)} aria-label="Toggle wishlist"><Heart fill={isWishlisted(product.id) ? 'currentColor' : 'none'} /></button>
        <Link to={`/products/${product.id}`}><img src={product.image} alt={product.name} /></Link>
      </div>
      <div className="product-info">
        <p className="product-category">{product.category}</p>
        <Link className="product-name" to={`/products/${product.id}`}>{product.name}</Link>
        <div className="rating"><Star size={15} fill="currentColor" /> {product.rating} <span>({product.reviews})</span></div>
        <div className="price-row"><strong>₹{product.price.toLocaleString('en-IN')}</strong><del>₹{product.originalPrice.toLocaleString('en-IN')}</del></div>
        <div className="product-buttons">
          <button type="button" className="primary-button" onClick={() => addToCart(product)}><ShoppingCart size={17} /> Add to Cart</button>
          <Link className="outline-button" to={`/products/${product.id}`}>Details</Link>
        </div>
      </div>
    </article>
  )
}
