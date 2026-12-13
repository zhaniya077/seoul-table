import { memo } from "react"
import { useShop } from "../context/ShopContext"
function ProductCard({
  product,
  onViewDetails,
  onAddToCart,
  onBuyNow,
}) {
  const { favorites, toggleFavorite } = useShop()
  return (
    <div className="product-card">
      <div className="product-image">
        <img src={product.image} alt={product.name} loading="lazy" />
      </div>

      <p className="category">{product.category}</p>

      <h3>{product.name}</h3>

      <p className="description">
        {product.description}
      </p>

      <p className="price">
        {product.price.toLocaleString()} ₸
      </p>

      <div className="card-buttons">
<button aria-pressed={favorites.includes(product.id)} onClick={() => toggleFavorite(product.id)}>{favorites.includes(product.id) ? "Remove favorite" : "Add favorite"}</button>
        <button onClick={() => onViewDetails(product)}>
          View Details
        </button>

        <button
          className="cart-button"
          onClick={() => onAddToCart(product)}
        >
          Add to Cart
        </button>

        <button
          className="buy-button"
          onClick={() => onBuyNow(product)}
        >
          Order Now
        </button>
      </div>
    </div>
  )
}
export default memo(ProductCard)
