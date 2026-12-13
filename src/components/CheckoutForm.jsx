import { useState } from "react"
function CheckoutForm({ cart, onPlaceOrder, onClearCart, onGoHome }) {
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    paymentMethod: 'cash',
    cardHolder: '',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    comment: '',
  })

  const [errors, setErrors] = useState({})
  const [orderInfo, setOrderInfo] = useState(null)

  const handleChange = (event) => {
    const { name, value } = event.target

    setForm((prev) => ({
  ...prev,
  [name]: value,
}))

setErrors((prev) => ({
  ...prev,
  [name]: undefined,
}))
}

const validateForm = () => {
  const newErrors = {}

  if (!form.fullName.trim()) {
    newErrors.fullName = 'Full name is required'
  }

  if (!form.email.trim()) {
    newErrors.email = 'Email is required'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    newErrors.email = 'Invalid email address'
  }

  if (!form.phone.trim()) {
    newErrors.phone = 'Phone number is required'
  } else if (form.phone.replace(/\D/g, '').length < 10) {
    newErrors.phone = 'Invalid phone number'
  }

  if (!form.address.trim()) {
    newErrors.address = 'Address is required'
  }

  if (!form.city.trim()) {
    newErrors.city = 'City is required'
  }

  if (form.paymentMethod === 'card') {
    if (!form.cardHolder.trim()) {
      newErrors.cardHolder = 'Cardholder name is required'
    }

    if (!/^\d{16}$/.test(form.cardNumber.replace(/\s/g, ''))) {
      newErrors.cardNumber = 'Enter a 16-digit card number'
    }

    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(form.expiryDate)) {
      newErrors.expiryDate = 'Use MM/YY format'
    }

    if (!/^\d{3,4}$/.test(form.cvv)) {
      newErrors.cvv = 'Invalid CVV'
    }
  }

  setErrors(newErrors)

  return Object.keys(newErrors).length === 0
}

const handleSubmit = (event) => {
  event.preventDefault()

  if (!validateForm()) {
    return
  }

  if (cart.length === 0) {
    alert('Your shopping cart is empty!')
    return
  }

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )

  const orderDate = new Date().toISOString()

const newOrder = {
  orderId: `ORD-${crypto.randomUUID()}`,
  fullName: form.fullName,
  email: form.email,
  phone: form.phone,
  address: form.address,
  city: form.city,
  paymentMethod: form.paymentMethod,
  products: [...cart],
  total: total,
  date: orderDate,
  status: 'Processing',
  history: [
    {
      status: 'Processing',
      date: orderDate
    }
  ]
}

const savedOrders = JSON.parse(
  localStorage.getItem('seoulTableOrders') || '[]'
)

localStorage.setItem(
  'seoulTableOrders',
  JSON.stringify([...savedOrders, newOrder])
)

setOrderInfo(newOrder)

alert(
  `Order successfully placed!\nOrder ID: ${newOrder.orderId}`
)

onPlaceOrder()
resetForm()
}

const resetForm = () => {
  setForm({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    paymentMethod: 'cash',
    cardHolder: '',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    comment: '',
  })

  setErrors({})
}

return (
    <> <button type="button" onClick={onGoHome}>Back to Shop</button>
  <div className="checkout-page">
    <h2>Order Checkout</h2>
    <p>Complete your order information</p>
<p role="note">
  Demo checkout only. Do not enter real card details.
</p>

    <form className="checkout-form" onSubmit={handleSubmit}>

      <h3>Customer Information</h3>

      <label htmlFor="CheckoutForm-FullName">Full Name</label>
      <input id="CheckoutForm-FullName"
        type="text"
        name="fullName"
        placeholder="Enter your full name"
        value={form.fullName}
        onChange={handleChange}
      />

      {errors.fullName && (
        <p className="error-message" role="alert" >{errors.fullName}</p>
      )}

      <label htmlFor="CheckoutForm-Email">Email</label>
      <input id="CheckoutForm-Email"
        type="email"
        name="email"
        placeholder="Enter your email"
        value={form.email}
        onChange={handleChange}
      />

      {errors.email && (
        <p className="error-message" role="alert" >{errors.email}</p>
      )}

      <label htmlFor="CheckoutForm-PhoneNumber">Phone Number</label>
      <input id="CheckoutForm-PhoneNumber"
        type="tel"
        name="phone"
        placeholder="+7 777 123 45 67"
        value={form.phone}
        onChange={handleChange}
      />

      {errors.phone && (
        <p className="error-message" role="alert" >{errors.phone}</p>
      )}

      <h3>Delivery Information</h3>

      <label htmlFor="CheckoutForm-DeliveryAddress">Delivery Address</label>
      <input id="CheckoutForm-DeliveryAddress"
        type="text"
        name="address"
        placeholder="Street, building, apartment"
        value={form.address}
        onChange={handleChange}
      />

      {errors.address && (
        <p className="error-message" role="alert">{errors.address}</p>
      )}

      <label htmlFor="CheckoutForm-City">City</label>
      <input id="CheckoutForm-City"
        type="text"
        name="city"
        placeholder="Enter your city"
        value={form.city}
        onChange={handleChange}
      />

      {errors.city && (
        <p className="error-message" role="alert" >{errors.city}</p>
      )}

      <h3>Payment Method</h3>

      <label>
        <input
          type="radio"
          name="paymentMethod"
          value="card"
          checked={form.paymentMethod === 'card'}
          onChange={handleChange}
        />
        Bank Card
      </label>

      <label>
        <input
          type="radio"
          name="paymentMethod"
          value="cash"
          checked={form.paymentMethod === 'cash'}
          onChange={handleChange}
        />
        Cash on Delivery
      </label>

      {form.paymentMethod === 'card' && (
        <div className="card-fields">

          <label htmlFor="CheckoutForm-CardholderName">Cardholder Name</label>
          <input id="CheckoutForm-CardholderName"
            type="text"
            name="cardHolder"
            value={form.cardHolder}
            onChange={handleChange}
          />

          {errors.cardHolder && (
            <p className="error-message" role="alert">{errors.cardHolder}</p>
          )}

          <label htmlFor="CheckoutForm-CardNumber">Card Number</label>
          <input id="CheckoutForm-CardNumber"
            type="text"
            name="cardNumber"
            placeholder="1234 5678 9012 3456"
            value={form.cardNumber}
            onChange={handleChange}
          />

          {errors.cardNumber && (
            <p className="error-message" role="alert">{errors.cardNumber}</p>
          )}

          <label htmlFor="CheckoutForm-ExpiryDate">Expiry Date</label>
          <input id="CheckoutForm-ExpiryDate"
            type="text"
            name="expiryDate"
            placeholder="MM/YY"
            value={form.expiryDate}
            onChange={handleChange}
          />

          {errors.expiryDate && (
            <p className="error-message" role="alert">{errors.expiryDate}</p>
          )}

          <label htmlFor="CheckoutForm-CVV">CVV</label>
          <input id="CheckoutForm-CVV"
            type="password"
            name="cvv"
            placeholder="123"
            value={form.cvv}
            onChange={handleChange}
          />

          {errors.cvv && (
            <p className="error-message" role="alert">{errors.cvv}</p>
          )}

        </div>
      )}

      <h3>Additional Information</h3>

      <label htmlFor="CheckoutForm-OrderComment">Order Comment</label>
      <textarea id="CheckoutForm-OrderComment"
        name="comment"
        placeholder="Additional comments (optional)"
        value={form.comment}
        onChange={handleChange}
      />

      <button type="submit" className="place-order-button">
        Place Order
      </button>

      <button
        type="button"
        onClick={resetForm}
      >
        Reset Form
      </button>

      <button
        type="button"
        onClick={onClearCart}
      >
        Clear Cart
      </button>

    </form>

    {orderInfo && (
  <div className="order-summary">
    <h2>Your Order</h2>

    <p><strong>Full Name:</strong> {orderInfo.fullName}</p>
    <p><strong>Email:</strong> {orderInfo.email}</p>
    <p><strong>Phone:</strong> {orderInfo.phone}</p>
    <p>
      <strong>Delivery Address:</strong>{' '}
      {orderInfo.address}, {orderInfo.city}
    </p>

    <h3>Ordered Dishes</h3>

    {orderInfo.products.map((item) => (
      <div key={item.id} className="order-item">
        <span>{item.name} × {item.quantity}</span>
        <span>{(item.price * item.quantity).toLocaleString()} ₸</span>
      </div>
  ))}

    <h3>Total: {orderInfo.total.toLocaleString()} ₸</h3>

    <p>
      <strong>Payment Method:</strong>{' '}
      {orderInfo.paymentMethod === 'card'
        ? 'Bank Card'
        : 'Cash on Delivery'}
    </p>
  </div>
)}
  </div>
  </>
)
}
export default CheckoutForm
