import { useState, useEffect } from "react"
function OrderTracking() {
  const [orders, setOrders] = useState(() => {
    return JSON.parse(localStorage.getItem('seoulTableOrders') || '[]')
  })

  const [searchId, setSearchId] = useState('')
  const [selectedId, setSelectedId] = useState('')
  const [searched, setSearched] = useState(false)

  const selectedOrder = orders.find(
  order => order.orderId.toLowerCase() === selectedId.toLowerCase()
)
  
  const statuses = ['Processing', 'Shipped', 'Delivered']

  useEffect(() => {
    localStorage.setItem('seoulTableOrders', JSON.stringify(orders))
  }, [orders])

  const handleSearch = (event) => {
    event.preventDefault()
    setSelectedId(searchId.trim())
    setSearched(true)
  }

  const updateStatus = (orderId) => {
    setOrders(prevOrders =>
      prevOrders.map(order => {
        if (order.orderId !== orderId) return order

        const currentIndex = statuses.indexOf(order.status)

        if (currentIndex >= statuses.length - 1) {
          return order
        }

        const nextStatus = statuses[currentIndex + 1]

        return {
          ...order,
          status: nextStatus,
          history: [
            ...order.history,
            {
              status: nextStatus,
              date: new Date().toISOString()
            }
          ]
        }
      })
    )
  }

  return (
    <section className="tracking-page">
      <h2>Order Tracking</h2>
      <p>Track your order and delivery status</p>

      <form className="tracking-search" onSubmit={handleSearch}>
        <input
          type="text"
          required
          autoComplete="off"
          aria-label="Order ID"
          placeholder="Enter your Order ID"
          value={searchId}
          onChange={e => setSearchId(e.target.value)}
        />

        <button type="submit">Track Order</button>
      </form>

      {searched && !selectedOrder && (
       <p className="tracking-error" role="alert">Order not found</p>
      )}

      {selectedOrder && (
        <div className="tracking-details">
          <h3>Order Details</h3>

          <p>Order ID: {selectedOrder.orderId}</p>

          <p>
            Order Date: {' '}
            {new Date(selectedOrder.date).toLocaleString()}
          </p>

          <p aria-live="polite">Status: {selectedOrder.status}</p>

          <h3>Dishes</h3>

          {selectedOrder.products.map(item => (
            <div className="tracking-product" key={item.id}>
              <img src={item.image} alt={item.name} />
              <div>
                <h4>{item.name}</h4>
                <p>Quantity: {item.quantity}</p>
                <p>{item.price.toLocaleString()} ₸</p>
              </div>
            </div>
          ))}

          <h3>
            Total: {selectedOrder.total.toLocaleString()} ₸
          </h3>

          <h3>Delivery Timeline</h3>

          <div className="delivery-timeline">
            {statuses.map((status, index) => {
              const currentIndex = statuses.indexOf(
                selectedOrder.status
              )

              return (
                <div
                  key={status}
                  className={`timeline-step ${
                    index < currentIndex
                      ? 'completed'
                      : index === currentIndex
                      ? 'current'
                      : 'pending'
                  }`}
                >
                  <div className="timeline-circle">
                    {index < currentIndex ? '✓' : index + 1}
                  </div>

                  <p>{status}</p>
                </div>
              )
            })}
          </div>

          {selectedOrder.status !== 'Delivered' && (
            <button
              className="update-status-btn"
              onClick={() => updateStatus(selectedOrder.orderId)}
            >
              Update Status
            </button>
          )}

          <h3>Status History</h3>

          <div className="status-history">
            {selectedOrder.history.map((entry, index) => (
              <div className="history-item" key={index}>
                <strong>{entry.status}</strong>
                <p>{new Date(entry.date).toLocaleString()}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="all-orders">
        <h3>My Orders</h3>

        {orders.length === 0 && (
          <p>No orders yet</p>
        )}

        {orders.map(order => (
          <div className="order-history-card" key={order.orderId}>
            <p>Order ID: {order.orderId}</p>
            <p>{new Date(order.date).toLocaleString()}</p>
            <p>Status: {order.status}</p>
            <p>Total: {order.total.toLocaleString()} ₸</p>

            <button onClick={() => {
              setSelectedId(order.orderId)
              setSearchId(order.orderId)
              setSearched(true)
            }}>
              View Order
            </button>
          </div>
        ))}
      </div>
    </section>
  )
}
export default OrderTracking
