import '../styles/ProductCard.css'

export function ProductCard({ product, onAddToCart }) {
  return (
    <div className="product-card">
      <div className="product-image">
        <div className="image-placeholder">📦</div>
        {product.stock < 5 && <span className="stock-badge">Low Stock</span>}
      </div>
      
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-description">{product.description}</p>
        
        <div className="product-rating">
          <span className="stars">⭐⭐⭐⭐</span>
          <span className="rating-count">(128)</span>
        </div>

        <div className="product-price">
          <span className="current-price">₹{product.price}</span>
          <span className="original-price">₹{Math.round(product.price * 1.3)}</span>
          <span className="discount">23% off</span>
        </div>

        <div className="product-stock">
          Stock: <strong>{product.stock}</strong>
        </div>

        <button 
          className="add-to-cart-btn"
          onClick={() => onAddToCart(product)}
        >
          Add to Cart
        </button>
      </div>
    </div>
  )
}
