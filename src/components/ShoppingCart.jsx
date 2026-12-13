import { cartTotal } from "../utils/menu"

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
      <div
        className="shopping-cart"
        role="dialog"
        aria-labelledby="cart-title"
      >
        <button
          type="button"
          className="close-button"
          aria-label="Close shopping cart"
          onClick={onClose}
        >
          ×
        </button>

        <h2 id="cart-title">Shopping Cart</h2>

        {cart.length === 0 ? (
          <p className="empty-cart" role="status">
            Your cart is empty.
          </p>
        ) : (
          <>
            <div className="cart-items">
              {cart.map((item) => (
                <div className="cart-item" key={item.id}>
                  <img src={item.image} alt={item.name} />

                  <div className="cart-item-info">
                    <h3>{item.name}</h3>

                    <p>{item.price.toLocaleString()} ₸</p>

                    <div className="quantity-controls">
                      <button
                        type="button"
                        aria-label={`Decrease quantity of ${item.name}`}
                        onClick={() => onDecrease(item.id)}
                      >
                        −
                      </button>

                      <span aria-live="polite">
                        {item.quantity}
                      </span>

                      <button
                        type="button"
                        aria-label={`Increase quantity of ${item.name}`}
                        onClick={() => onIncrease(item.id)}
                      >
                        +
                      </button>
                    </div>

                    <button
                      type="button"
                      className="remove-button"
                      aria-label={`Remove ${item.name}`}
                      onClick={() => onRemove(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="cart-total">
              <h3 aria-live="polite">
                Total: {totalPrice.toLocaleString()} ₸
              </h3>

              <button
                type="button"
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
