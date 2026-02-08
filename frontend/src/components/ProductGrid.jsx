import { ProductCard } from './ProductCard'
import '../styles/ProductGrid.css'

export function ProductGrid({ products, onAddToCart, title = 'Top Deals' }) {
  return (
    <section className="product-section">
      <div className="section-header">
        <h2>{title}</h2>
        <a href="#" className="view-all">View All →</a>
      </div>
      
      <div className="product-grid">
        {products.map(product => (
          <ProductCard 
            key={product.id} 
            product={product}
            onAddToCart={onAddToCart}
          />
        ))}
      </div>
    </section>
  )
}
