import { validDish } from "../utils/menu"
import { useState } from "react"

function AddProductForm({ onAddProduct }) {
  const [name, setName] = useState('')
  const [category, setCategory] = useState('Rice & Mains')
  const [price, setPrice] = useState('')
  const [description, setDescription] = useState('')
  const [success, setSuccess] = useState(false)

  const valid =
    validDish(name.trim(), price, description.trim()) &&
    Number.isFinite(Number(price)) &&
    Number(price) > 0

  const handleSubmit = (event) => {
    event.preventDefault()

    if (!valid) {
      return
    }

    const newProduct = {
      id: Date.now(),
      name: name.trim(),
      category: category,
      price: Number(price),
      description: description.trim(),
      fullDescription: description.trim(),
      additionalInfo: 'Added by the user.',
      image: '/images/bibimbap.jpg',
    }

    onAddProduct(newProduct)
    setSuccess(true)

    setName('')
    setCategory('Rice & Mains')
    setPrice('')
    setDescription('')
  }

  return (
    <div className="add-product-box">
      <p className="section-label">CUSTOM MENU</p>
      <h2>Add Dish</h2>

      <form
        className="add-product-form"
        onSubmit={handleSubmit}
        onChange={() => setSuccess(false)}
      >
        <input
          type="text"
          aria-label="Dish name"
          placeholder="Dish name"
          required
          value={name}
          onChange={(event) => setName(event.target.value)}
        />

        <select
          aria-label="Dish category"
          value={category}
          onChange={(event) => setCategory(event.target.value)}
        >
          <option value="Rice & Mains">Rice & Mains</option>
          <option value="Street Food">Street Food</option>
          <option value="Soups & Noodles">Soups & Noodles</option>
          <option value="Sides">Sides</option>
          <option value="Desserts & Drinks">Desserts & Drinks</option>
        </select>

        <input
          type="number"
          aria-label="Price"
          placeholder="Price"
          min="0.01"
          step="any"
          required
          value={price}
          onChange={(event) => setPrice(event.target.value)}
        />

        <input
          type="text"
          aria-label="Description"
          placeholder="Description"
          required
          value={description}
          onChange={(event) => setDescription(event.target.value)}
        />

        <p role="status" aria-live="polite">
          {success
            ? "Dish added successfully"
            : !valid
            ? "Enter a name, positive price and description."
            : "Ready to add"}
        </p>

        <button type="submit" disabled={!valid}>
          Add Dish
        </button>
      </form>
    </div>
  )
}

export default AddProductForm
