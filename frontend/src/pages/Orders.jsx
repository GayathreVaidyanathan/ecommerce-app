import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import axios from '../api/axios';
import { useNavigate } from 'react-router-dom';

export default function Orders() {
  const { token } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    if (!token) { navigate('/login'); return; }
    axios.get('/orders/my-orders', {
      headers: { Authorization: `Bearer ${token}` }
    }).then(res => setOrders(res.data));
  }, []);

  return (
    <div className="cart-container">
      <h2>📦 My Orders</h2>
      {orders.length === 0 && <p style={{textAlign:'center', color:'#999'}}>No orders yet!</p>}
      {orders.map(order => (
        <div key={order.id} className="order-card">
          <div className="order-header">
            <span>Order #{order.id}</span>
            <span>${order.total.toFixed(2)}</span>
          </div>
          <p className="order-date">{new Date(order.created_at).toLocaleDateString()}</p>
        </div>
      ))}
    </div>
  );
}