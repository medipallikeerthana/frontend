import { ArrowRight, Headphones, Laptop, ShieldCheck, Truck } from 'lucide-react'
import { Link } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { categories, products } from '../data/products'

export default function Home() {
  return (
    <>
      <section className="hero-section">
        <div className="hero-copy">
          <span className="eyebrow">The Season Edit</span>
          <h1>Technology that<br />fits your lifestyle.</h1>
          <p>Discover thoughtful upgrades for work, travel, and everyday moments.</p>
          <Link className="hero-button" to="/products">Shop now <ArrowRight size={18} /></Link>
        </div>
        <div className="hero-art">
          <div className="hero-glow"></div>
          <img src="https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=900&q=85" alt="Modern electronics" />
        </div>
      </section>
      <section className="benefits">
        <div><Truck /><span><strong>Free delivery</strong><small>On orders above ₹999</small></span></div>
        <div><ShieldCheck /><span><strong>Secure shopping</strong><small>Safe demo experience</small></span></div>
        <div><Headphones /><span><strong>Dedicated support</strong><small>We are here to help</small></span></div>
      </section>
      <section className="section">
        <div className="section-heading"><div><span>Explore</span><h2>Popular categories</h2></div><Link to="/products">View all <ArrowRight size={16} /></Link></div>
        <div className="category-grid">
          {categories.map((category, index) => <Link key={category} className="category-card" to={`/products?category=${category}`}><span>0{index + 1}</span><Laptop /><h3>{category}</h3><p>Shop collection</p></Link>)}
        </div>
      </section>
      <section className="section">
        <div className="section-heading"><div><span>Curated for you</span><h2>Trending now</h2></div><Link to="/products">View all <ArrowRight size={16} /></Link></div>
        <div className="product-grid">{products.slice(0, 4).map((product) => <ProductCard key={product.id} product={product} />)}</div>
      </section>
      <section className="promo-band">
        <div><span>Weekend special</span><h2>Save up to 40% on top picks</h2><p>Limited-time offers across our most-loved essentials.</p></div>
        <Link to="/products" className="light-button">Explore offers</Link>
      </section>
      <section className="section testimonial-section">
        <div className="section-heading"><div><span>ShopNest community</span><h2>Loved by happy shoppers</h2></div></div>
        <div className="testimonial-grid">
          {[
            ['“The headphones are excellent and arrived quickly. The whole experience felt effortless.”', 'Riya Sharma', 'Verified buyer'],
            ['“Great range, clear pricing, and a polished interface. My new smartwatch is perfect.”', 'Arjun Mehta', 'Verified buyer'],
          ].map(([quote, name, role]) => <blockquote key={name}><p>{quote}</p><footer><strong>{name}</strong><span>{role}</span></footer></blockquote>)}
        </div>
      </section>
      <section className="newsletter">
        <div><span>Stay in the loop</span><h2>Get deals and new arrivals</h2></div>
        <form onSubmit={(event) => { event.preventDefault(); event.currentTarget.reset(); alert('You are subscribed!') }}><input type="email" required placeholder="Email address" /><button>Subscribe</button></form>
      </section>
    </>
  )
}
