import { useState, useEffect } from 'react'
import { Header } from '../components/Header'
import { Banner } from '../components/Banner'
import { ProductGrid } from '../components/ProductGrid'
import { Cart } from '../components/Cart'
import { api } from '../services/api'
import '../styles/Shopping.css'

export function Shopping() {
  const [products, setProducts] = useState([])
  const [cart, setCart] = useState([])
  const [loading, setLoading] = useState(true)
  const [showCart, setShowCart] = useState(false)

  useEffect(() => {
    api.products.list()
      .then(res => setProducts(res.data))
      .catch(err => console.error('Error fetching products:', err))
      .finally(() => setLoading(false))
  }, [])

  const handleAddToCart = (product) => {
    setCart([...cart, product])
  }

  const handleRemoveFromCart = (index) => {
    setCart(cart.filter((_, i) => i !== index))
  }

  if (loading) {
    return <div className="loading">Loading...</div>
  }

  return (
    <div className="shopping-app">
      <Header cartCount={cart.length} />
      
      <main className="main-content">
        {showCart ? (
          <div className="container">
            <button className="back-btn" onClick={() => setShowCart(false)}>
              ← Back to Shopping
            </button>
            <Cart items={cart} onRemove={handleRemoveFromCart} />
          </div>
        ) : (
          <>
            <div className="container">
              <Banner />
              <ProductGrid 
                products={products} 
                onAddToCart={handleAddToCart}
                title="Top Deals"
              />
            </div>
          </>
        )}
      </main>

      {!showCart && cart.length > 0 && (
        <button 
          className="floating-cart"
          onClick={() => setShowCart(true)}
        >
          🛒 {cart.length}
        </button>
      )}
    </div>
  )
}
