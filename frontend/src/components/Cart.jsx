import '../styles/Cart.css'

export function Cart({ items, onRemove }) {
  const total = items.reduce((sum, item) => sum + item.price, 0)

  if (items.length === 0) {
    return (
      <div className="cart-empty">
        <div className="empty-icon">🛒</div>
        <p>Your cart is empty</p>
      </div>
    )
  }

  return (
    <div className="cart-container">
      <h2>Shopping Cart ({items.length} items)</h2>
      
      <div className="cart-items">
        {items.map((item, idx) => (
          <div key={idx} className="cart-item">
            <div className="item-image">📦</div>
            <div className="item-details">
              <h4>{item.name}</h4>
              <p>₹{item.price}</p>
            </div>
            <button 
              className="remove-btn"
              onClick={() => onRemove(idx)}
            >
              ✕
            </button>
          </div>
        ))}
      </div>

      <div className="cart-summary">
        <div className="summary-row">
          <span>Subtotal:</span>
          <span>₹{total}</span>
        </div>
        <div className="summary-row">
          <span>Shipping:</span>
          <span>Free</span>
        </div>
        <div className="summary-row total">
          <span>Total:</span>
          <span>₹{total}</span>
        </div>
        <button className="checkout-btn">Proceed to Checkout</button>
      </div>
    </div>
  )
}
