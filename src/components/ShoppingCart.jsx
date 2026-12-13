import {cartTotal} from "../utils/menu"
function ShoppingCart({
  cart,
  onClose,
  onIncrease,
  onDecrease,
  onRemove,
  onCheckout,
}) {
  const totalPrice = cartTotal(cart)

  return (
    <div className="cart-overlay">
      <div className="shopping-cart">
        <button className="close-button" onClick={onClose}>
          ×
        </button>

        <h2>Shopping Cart</h2>

        {cart.length === 0 ? (
          <p className="empty-cart">Your cart is empty.</p>
        ) : (
          <>
            <div className="cart-items">
              {cart.map((item) => (
                <div className="cart-item" key={item.id}>
                  <img src={item.image} alt={item.name} />

                  <div className="cart-item-info">
                    <h3>{item.name}</h3>

                    <p>
                      {item.price.toLocaleString()} ₸
                    </p>

                    <div className="quantity-controls">
                      <button onClick={() => onDecrease(item.id)}>
                        −
                      </button>

                      <span>{item.quantity}</span>

                      <button onClick={() => onIncrease(item.id)}>
                        +
                      </button>
                    </div>

                    <button
                      className="remove-button"
                      onClick={() => onRemove(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="cart-total">
              <h3>
                Total: {totalPrice.toLocaleString()} ₸
              </h3>

              <button
                className="checkout-button"
                onClick={onCheckout}
              >
                Checkout
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
export default ShoppingCart
