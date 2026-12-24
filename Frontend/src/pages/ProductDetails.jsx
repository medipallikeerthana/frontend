import { Minus, Plus, Heart, ShoppingCart, Star, Truck } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { products } from '../data/products'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'

export default function ProductDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const product = products.find((item) => item.id === Number(id))
  const [quantity, setQuantity] = useState(1)
  const [reviews, setReviews] = useState(() => JSON.parse(localStorage.getItem(`shopnest-reviews-${id}`)) || [])
  const [reviewOpen, setReviewOpen] = useState(false)
  const [review, setReview] = useState({ rating: 5, title: '', text: '' })
  const { addToCart } = useCart()
  const { toggleWishlist, isWishlisted } = useWishlist()

  const average = useMemo(() => {
    const all = reviews.map((item) => item.rating)
    return all.length ? ((product.rating * 128 + all.reduce((sum, value) => sum + value, 0)) / (128 + all.length)).toFixed(1) : product.rating
  }, [product, reviews])

  if (!product) return <div className="empty-state"><h1>Product not found</h1></div>
  const discount = Math.round((1 - product.price / product.originalPrice) * 100)

  const addReview = (event) => {
    event.preventDefault()
    const next = [...reviews, { ...review, name: 'Verified Buyer', date: new Date().toLocaleDateString() }]
    setReviews(next)
    localStorage.setItem(`shopnest-reviews-${id}`, JSON.stringify(next))
    setReviewOpen(false)
    setReview({ rating: 5, title: '', text: '' })
  }

  const buyNow = () => {
    addToCart(product, quantity)
    navigate('/checkout')
  }

  return (
    <div className="page-container">
      <div className="details-layout">
        <div className="details-image"><img src={product.image} alt={product.name} /></div>
        <div className="details-info">
          <span className="details-category">{product.category}</span>
          <h1>{product.name}</h1>
          <div className="rating large"><Star size={18} fill="currentColor" /> {average} <span>{product.reviews + reviews.length} reviews</span></div>
          <div className="details-price"><strong>₹{product.price.toLocaleString('en-IN')}</strong><del>₹{product.originalPrice.toLocaleString('en-IN')}</del><b>{discount}% OFF</b></div>
          <p className="details-description">{product.description}</p>
          <p className="stock"><span></span> In stock — {product.stock} available</p>
          <div className="purchase-row">
            <div className="quantity-control"><button onClick={() => setQuantity((value) => Math.max(1, value - 1))}><Minus /></button><b>{quantity}</b><button onClick={() => setQuantity((value) => value + 1)}><Plus /></button></div>
            <button className="primary-button" onClick={() => addToCart(product, quantity)}><ShoppingCart size={18} /> Add to Cart</button>
            <button className="buy-button" onClick={buyNow}>Buy Now</button>
            <button className={isWishlisted(product.id) ? 'wish-detail active' : 'wish-detail'} onClick={() => toggleWishlist(product)}><Heart fill={isWishlisted(product.id) ? 'currentColor' : 'none'} /></button>
          </div>
          <div className="delivery-note"><Truck /><span><strong>Delivery available</strong><small>Estimated arrival in 3–5 days</small></span></div>
        </div>
      </div>
      <div className="details-tabs">
        <section><h2>Product features</h2><ul>{product.features.map((feature) => <li key={feature}>{feature}</li>)}</ul></section>
        <section><h2>Specifications</h2><dl>{Object.entries(product.specifications).map(([key, value]) => <div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}</dl></section>
      </div>
      <section className="reviews-section">
        <div className="section-heading"><div><span>Customer feedback</span><h2>Reviews</h2></div><button className="outline-button" onClick={() => setReviewOpen(!reviewOpen)}>Write a review</button></div>
        {reviewOpen && <form className="review-form" onSubmit={addReview}><label>Rating<select value={review.rating} onChange={(event) => setReview({ ...review, rating: Number(event.target.value) })}><option value="5">5 — Excellent</option><option value="4">4 — Good</option><option value="3">3 — Average</option><option value="2">2 — Poor</option><option value="1">1 — Very poor</option></select></label><label>Title<input required value={review.title} onChange={(event) => setReview({ ...review, title: event.target.value })} /></label><label>Review<textarea required value={review.text} onChange={(event) => setReview({ ...review, text: event.target.value })} /></label><button className="primary-button">Submit review</button></form>}
        <div className="review-list">
          {reviews.length ? reviews.map((item, index) => <article key={index}><div className="review-stars">{[1,2,3,4,5].map((star) => <Star key={star} size={15} fill={star <= item.rating ? 'currentColor' : 'none'} />)}</div><h3>{item.title}</h3><p>{item.text}</p><small>{item.name} · {item.date}</small></article>) : <p className="muted">Be the first to share your experience.</p>}
        </div>
      </section>
    </div>
  )
}
