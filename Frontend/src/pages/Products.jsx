import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { categories, products as productData } from '../data/products'

export default function Products() {
  const [params] = useSearchParams()
  const [search, setSearch] = useState(params.get('search') || '')
  const [category, setCategory] = useState(params.get('category') || 'All')
  const [sort, setSort] = useState('popular')
  const [limit, setLimit] = useState(6)
  const [maxPrice, setMaxPrice] = useState(3000)

  const filtered = useMemo(() => {
    let result = productData.filter((product) =>
      product.name.toLowerCase().includes(search.toLowerCase()) &&
      (category === 'All' || product.category === category) &&
      product.price <= maxPrice
    )
    if (sort === 'low') result = [...result].sort((a, b) => a.price - b.price)
    if (sort === 'high') result = [...result].sort((a, b) => b.price - a.price)
    if (sort === 'rating') result = [...result].sort((a, b) => b.rating - a.rating)
    if (sort === 'popular') result = [...result].sort((a, b) => b.reviews - a.reviews)
    return result
  }, [search, category, sort, maxPrice])

  return (
    <div className="page-container">
      <div className="page-heading"><span>ShopNest collection</span><h1>All products</h1></div>
      <div className="catalog-layout">
        <aside className="filters">
          <h3>Filters</h3>
          <label>Search<input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Product name" /></label>
          <label>Category<select value={category} onChange={(event) => setCategory(event.target.value)}><option>All</option>{categories.map((item) => <option key={item}>{item}</option>)}</select></label>
          <label>Maximum price <strong>₹{maxPrice}</strong><input type="range" min="500" max="3000" step="100" value={maxPrice} onChange={(event) => setMaxPrice(Number(event.target.value))} /></label>
        </aside>
        <div>
          <div className="catalog-toolbar"><p>{filtered.length} products</p><select value={sort} onChange={(event) => setSort(event.target.value)}><option value="popular">Sort: Popularity</option><option value="low">Price: Low to high</option><option value="high">Price: High to low</option><option value="rating">Highest rated</option></select></div>
          {filtered.length ? <div className="product-grid">{filtered.slice(0, limit).map((product) => <ProductCard key={product.id} product={product} />)}</div> : <div className="empty-state"><h2>No products found</h2><p>Try changing your search or filters.</p></div>}
          {limit < filtered.length && <button className="load-button" onClick={() => setLimit((value) => value + 3)}>Load more</button>}
        </div>
      </div>
    </div>
  )
}
