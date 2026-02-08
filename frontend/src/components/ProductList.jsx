import { useState, useEffect } from 'react'
import { api } from '../services/api'

export function ProductList() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [cart, setCart] = useState([])

  useEffect(() => {
    api.products.list()
      .then(res => setProducts(res.data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false))
  }, [])

  const addToCart = (product) => {
    setCart([...cart, product])
  }

  if (loading) return <div>Loading...</div>

  return (
    <div>
      <h2>Products</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
        {products.map(product => (
          <div key={product.id} style={{ border: '1px solid #ccc', padding: '10px' }}>
            <h3>{product.name}</h3>
            <p>{product.description}</p>
            <p><strong>${product.price}</strong></p>
            <p>Stock: {product.stock}</p>
            <button onClick={() => addToCart(product)}>Add to Cart</button>
          </div>
        ))}
      </div>
      <div style={{ marginTop: '20px' }}>
        <h3>Cart ({cart.length} items)</h3>
        {cart.map((item, idx) => (
          <div key={idx}>{item.name} - ${item.price}</div>
        ))}
      </div>
    </div>
  )
}
