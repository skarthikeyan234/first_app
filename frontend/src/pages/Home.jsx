import { useNavigate } from 'react-router-dom'
import '../styles/Home.css'

export function Home() {
  const navigate = useNavigate()

  return (
    <div className="home-container">
      <div className="home-content">
        <div className="home-header">
          <h1>ShopHub</h1>
          <p>Welcome to your e-commerce platform</p>
        </div>

        <div className="home-buttons">
          <button 
            className="home-btn inventory-btn"
            onClick={() => navigate('/inventory')}
          >
            <span className="btn-icon">📦</span>
            <span className="btn-text">Inventory</span>
            <span className="btn-desc">Manage products and stock</span>
          </button>

          <button 
            className="home-btn shopping-btn"
            onClick={() => navigate('/shopping')}
          >
            <span className="btn-icon">🛍️</span>
            <span className="btn-text">Shopping</span>
            <span className="btn-desc">Browse and buy products</span>
          </button>
        </div>
      </div>
    </div>
  )
}
