import { discountPrice } from "../utils/menu"
import { useState, useEffect } from "react"

function SaleProductCard({ product, onAddToCart }) {
  const [timeLeft, setTimeLeft] = useState(() => {
    const savedEnd = localStorage.getItem(
      `seoulTableSaleEnd_${product.id}`
    )

    const endTime = savedEnd
      ? Number(savedEnd)
      : Date.now() + product.duration * 1000

    if (!savedEnd) {
      localStorage.setItem(
        `seoulTableSaleEnd_${product.id}`,
        String(endTime)
      )
    }

    return Math.max(0, Math.ceil((endTime - Date.now()) / 1000))
  })

  useEffect(() => {
    const timer = setInterval(() => {
      const endTime = Number(
        localStorage.getItem(`seoulTableSaleEnd_${product.id}`)
      )

      const remaining = Math.max(
        0,
        Math.ceil((endTime - Date.now()) / 1000)
      )

      setTimeLeft(remaining)
    }, 1000)

    return () => clearInterval(timer)
  }, [product.id])

  const days = Math.floor(timeLeft / 86400)
  const hours = Math.floor((timeLeft % 86400) / 3600)
  const minutes = Math.floor((timeLeft % 3600) / 60)
  const seconds = timeLeft % 60

  const expired = timeLeft === 0

  const newPrice = expired
    ? product.oldPrice
    : discountPrice(product.oldPrice, product.discount)

  const formatTime = (number) =>
    String(number).padStart(2, '0')

  return (
    <div className="sale-card">
      <img src={product.image} alt={product.name} />

      <h3>{product.name}</h3>

      {expired ? (
        <p className="sale-expired" role="status">
          Sale Expired
        </p>
      ) : (
        <>
          <p className="sale-discount">
            -{product.discount}% OFF
          </p>

          <p className="sale-old-price">
            {product.oldPrice.toLocaleString()} ₸
          </p>

          <p className="sale-new-price">
            {newPrice.toLocaleString()} ₸
          </p>

          <div
            className="sale-timer"
            role="timer"
            aria-label="Time remaining until sale ends"
          >
            <span>{formatTime(days)}d</span>
            <span>{formatTime(hours)}h</span>
            <span>{formatTime(minutes)}m</span>
            <span>{formatTime(seconds)}s</span>
          </div>
        </>
      )}

      {expired && (
        <p className="sale-new-price">
          {product.oldPrice.toLocaleString()} ₸
        </p>
      )}

      <button
        type="button"
        aria-label={`Add to Cart: ${product.name}`}
        onClick={() =>
          onAddToCart({
            ...product,
            price: newPrice,
            quantity: 1,
          })
        }
      >
        Add to Cart
      </button>
    </div>
  )
}

export default SaleProductCard
