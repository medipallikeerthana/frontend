import { Heart, Trash2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useWishlist } from '../context/WishlistContext'
import { useCart } from '../context/CartContext'

export default function Wishlist() {
  const { wishlist, removeFromWishlist } = useWishlist()
  const { addToCart } = useCart()
  if (!wishlist.length) return <div className="page-container"><div className="empty-cart"><Heart /><h1>Your wishlist is empty</h1><p>Save items you would like to purchase later.</p><Link className="primary-button" to="/products">Browse products</Link></div></div>
  return <div className="page-container"><div className="page-heading"><span>Saved for later</span><h1>My wishlist</h1></div><div className="product-grid">{wishlist.map((product) => <article className="wishlist-card" key={product.id}><button onClick={() => removeFromWishlist(product.id)}><Trash2 /></button><Link to={`/products/${product.id}`}><img src={product.image} alt={product.name} /></Link><div><p>{product.category}</p><Link to={`/products/${product.id}`}><h3>{product.name}</h3></Link><strong>₹{product.price.toLocaleString('en-IN')}</strong><button className="primary-button" onClick={() => addToCart(product)}>Add to cart</button></div></article>)}</div></div>
}
