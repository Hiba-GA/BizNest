import React from 'react'
import './OrderCard.css'

function OrderCard({order}) {
  return (
    <div className="order-card">
      <div className="order-card-info">
        <span className="order-tag">ORDER ID: #...</span>
        <h3 className="order-id-main">#{order._id.slice(-6)}</h3>
        <p className="order-date">📅 {new Date(order.createdAt).toLocaleDateString()}</p>
        <div className="order-divider"></div>
        <span className="subtotal-label">SUBTOTAL</span>
        <p className="order-price-main">{order.totalPrice} <span>BD</span></p>
      </div>

      <div className="order-card-status">
        <div className="status-header">
          <span>STATUS</span>
          <div className={`status-pill ${order.status.toLowerCase()}`}>
            {order.status}
          </div>
        </div>
      </div>
    </div>
  )
}
export default OrderCard
