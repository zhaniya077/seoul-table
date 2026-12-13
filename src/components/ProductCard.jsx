import { memo } from "react"
import { useShop } from "../context/ShopContext"

function ProductCard({
  product,
  onViewDetails,
  onAddToCart,
  onBuyNow,
}) {
  const { favorites, toggleFavorite } = useShop()
  const isFavorite = favorites.includes(product.id)

  return (
    <div className="product-card">
      <div className="product-image">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
        />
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
        <button
          type="button"
          aria-pressed={isFavorite}
          aria-label={`Favorite: ${product.name}`}
          onClick={() => toggleFavorite(product.id)}
        >
          {isFavorite ? "Remove favorite" : "Add favorite"}
        </button>

        <button
          type="button"
          aria-label={`View Details: ${product.name}`}
          onClick={() => onViewDetails(product)}
        >
          View Details
        </button>

        <button
          type="button"
          className="cart-button"
          aria-label={`Add to Cart: ${product.name}`}
          onClick={() => onAddToCart(product)}
        >
          Add to Cart
        </button>

        <button
          type="button"
          className="buy-button"
          aria-label={`Order Now: ${product.name}`}
          onClick={() => onBuyNow(product)}
        >
          Order Now
        </button>
      </div>
    </div>
  )
}

export default memo(ProductCard)
