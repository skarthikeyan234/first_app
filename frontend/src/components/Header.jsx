import { useState } from 'react'
import '../styles/Header.css'

export function Header({ cartCount }) {
  const [searchQuery, setSearchQuery] = useState('')

  return (
    <header className="header">
      <div className="header-top">
        <div className="logo">
          <span className="logo-text">ShopHub</span>
        </div>
        
        <div className="search-bar">
          <input 
            type="text" 
            placeholder="Search for Products, Brands and More"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button className="search-btn">🔍</button>
        </div>

        <div className="header-actions">
          <div className="action-item">
            <span>👤</span>
            <span>Login</span>
          </div>
          <div className="action-item">
            <span>🏪</span>
            <span>Seller</span>
          </div>
          <div className="action-item cart">
            <span>🛒</span>
            <span>Cart</span>
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </div>
        </div>
      </div>

      <nav className="category-nav">
        <div className="category-item">
          <span>⏱️</span>
          <span>Minutes</span>
        </div>
        <div className="category-item">
          <span>📱</span>
          <span>Mobiles & Tablets</span>
        </div>
        <div className="category-item">
          <span>👗</span>
          <span>Fashion</span>
        </div>
        <div className="category-item">
          <span>⚡</span>
          <span>Electronics</span>
        </div>
        <div className="category-item">
          <span>📺</span>
          <span>TVs & Appliances</span>
        </div>
        <div className="category-item">
          <span>🏠</span>
          <span>Home & Furniture</span>
        </div>
        <div className="category-item">
          <span>✈️</span>
          <span>Flight Bookings</span>
        </div>
        <div className="category-item">
          <span>💄</span>
          <span>Beauty, Food...</span>
        </div>
        <div className="category-item">
          <span>🛒</span>
          <span>Grocery</span>
        </div>
      </nav>
    </header>
  )
}
