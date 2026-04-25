import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import axios from '../api/axios';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, clearCart, total } = useCart();
  const { token } = useAuth();
  const navigate = useNavigate();
  const [ordering, setOrdering] = useState(false);
  const [success, setSuccess] = useState('');

  const handleCheckout = async () => {
    if (!token) { navigate('/login'); return; }
    setOrdering(true);
    try {
      const items = cart.map(item => ({ product_id: item.id, quantity: item.quantity }));
      const res = await axios.post('/orders/', { items }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setSuccess(`🎉 Order #${res.data.order_id} placed! Total: $${res.data.total.toFixed(2)}`);
      clearCart();
    } catch (err) {
      alert('Checkout failed. Please login first.');
    }
    setOrdering(false);
  };

  if (success) return (
    <div className="auth-container">
      <h2>{success}</h2>
      <button onClick={() => navigate('/orders')}>View My Orders</button>
      <button onClick={() => navigate('/')} style={{marginTop:'1rem', background:'#666'}}>Continue Shopping</button>
    </div>
  );

  if (cart.length === 0) return (
    <div className="auth-container">
      <h2>🛒 Your cart is empty</h2>
      <button onClick={() => navigate('/')}>Start Shopping</button>
    </div>
  );

  return (
    <div className="cart-container">
      <h2>🛒 Your Cart</h2>
      {cart.map(item => (
        <div key={item.id} className="cart-item">
          <img src={item.image_url} alt={item.name} />
          <div className="cart-item-info">
            <h3>{item.name}</h3>
            <p>${item.price}</p>
          </div>
          <div className="cart-item-actions">
            <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>−</button>
            <span>{item.quantity}</span>
            <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
            <button onClick={() => removeFromCart(item.id)} className="remove-btn">🗑</button>
          </div>
          <span className="item-total">${(item.price * item.quantity).toFixed(2)}</span>
        </div>
      ))}
      <div className="cart-footer">
        <h3>Total: ${total.toFixed(2)}</h3>
        <button onClick={handleCheckout} disabled={ordering} className="checkout-btn">
          {ordering ? 'Placing Order...' : 'Checkout'}
        </button>
      </div>
    </div>
  );
}