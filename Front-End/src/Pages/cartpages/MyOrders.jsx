import React, { useEffect } from 'react'
import OrderCard from '../../components/OrderCard/OrderCard.jsx'
import { CartContext } from '../../contexts/CartContext.jsx';
import { useContext } from 'react';
import { getMyOrders } from '../../services/orderService.js';
import './MyOrders.css';

function MyOrders() {
    const {myOrders = [], setMyOrders} = useContext(CartContext);
    const token = localStorage.getItem("token");

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const orders = await getMyOrders(token);
                setMyOrders(orders);
            } catch (error) {
                console.error("Error fetching orders:", error);
            }
        };
        if (token) {
            fetchOrders();
        }
    }, [token, setMyOrders]);

  return (
    <div className="my-orders-page">
      <h1 className="my-orders-title">My Orders</h1>
      
      <div className="orders-container">
        {myOrders.length === 0 ? (
          <div className="no-orders">
            <p>No orders yet</p>
          </div>
        ) : (
          <ul className="orders-list">
            {myOrders.map(order=>(
                <li key={order.id || order._id} className="order-item-wrapper">
                    <OrderCard order={order}/>
                </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

export default MyOrders;