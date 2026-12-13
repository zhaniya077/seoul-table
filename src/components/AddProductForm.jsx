import {validDish} from "../utils/menu"
import { useState } from "react"
function AddProductForm({ onAddProduct }) {
  const [name, setName] = useState('')
  const [category, setCategory] = useState('Rice & Mains')
  const [price, setPrice] = useState('')
  const [description, setDescription] = useState('')

  const [success, setSuccess] = useState(false)
  const valid = validDish(name,price,description)
  const handleSubmit = (event) => {
    event.preventDefault()

    if (!valid) {
      alert('Please fill in all fields.')
      return
    }

    const newProduct = {
      id: Date.now(),
      name: name,
      category: category,
      price: Number(price),
      description: description,
      fullDescription: description,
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
      >
        <input
          type="text"
          aria-label="Dish name" placeholder="Dish name"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />

        <select aria-label="Dish category"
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
          aria-label="Price" placeholder="Price"
          value={price}
          onChange={(event) => setPrice(event.target.value)}
        />

        <input
          type="text"
          aria-label="Description" placeholder="Description"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
        />

        <p role="status">{success ? "Dish added successfully" : !valid ? "Enter a name, positive price and description." : "Ready to add"}</p>
        <button type="submit" disabled={!valid}>
          Add Dish
        </button>
      </form>
    </div>
  )
}
export default AddProductForm
