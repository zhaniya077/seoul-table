// @vitest-environment jsdom
import { afterEach, expect, test } from 'vitest'
import { render, screen, cleanup } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import DataState from '../components/DataState'
import AddProductForm from '../components/AddProductForm'
import { discountPrice, cartTotal, validDish } from '../utils/menu'

afterEach(cleanup)

test('discount price', () => {
  expect(discountPrice(2600, 30)).toBe(1820)
})

test('cart total', () => {
  expect(cartTotal([{ price: 100, quantity: 3 }])).toBe(300)
})

test('reject negative price', () => {
  expect(validDish('Rice', -1, 'Food')).toBe(false)
})

test('loading', () => {
  render(<DataState loading />)
  expect(screen.getByRole('status').textContent).toContain('Loading')
})

test('empty', () => {
  render(<DataState empty />)
  expect(screen.getByText('No dishes available.')).toBeTruthy()
})

test('error', () => {
  render(<DataState error="Offline" />)
  expect(screen.getByRole('alert').textContent).toContain('Offline')
})

test('retry click', async () => {
  let called = false

  render(
    <DataState error="Offline" retry={() => called = true} />
  )

  await userEvent.click(screen.getByRole('button'))
  expect(called).toBe(true)
})

test('add dish form', async () => {
  let dish

  render(<AddProductForm onAddProduct={p => dish = p} />)

  const u = userEvent.setup()

  expect(screen.getByRole('button', {
    name: 'Add Dish'
  }).disabled).toBe(true)

  await u.type(screen.getByLabelText('Dish name'), 'Rice')
  await u.type(screen.getByLabelText('Price'), '100')
  await u.type(screen.getByLabelText('Description'), 'Fresh')

  await u.click(screen.getByRole('button', {
    name: 'Add Dish'
  }))

  expect(dish.name).toBe('Rice')
})

test('empty cart total is zero', () => {
  expect(cartTotal([])).toBe(0)
})

test('zero discount keeps original price', () => {
  expect(discountPrice(2600, 0)).toBe(2600)
})

test('reject empty dish name', () => {
  expect(validDish('', 100, 'Fresh')).toBe(false)
})

test('dish form trims input and shows success', async () => {
  let dish

  render(<AddProductForm onAddProduct={p => dish = p} />)

  const u = userEvent.setup()

  await u.type(screen.getByLabelText('Dish name'), '  Rice  ')
  await u.type(screen.getByLabelText('Price'), '150')
  await u.type(screen.getByLabelText('Description'), '  Fresh  ')

  await u.click(screen.getByRole('button', {
    name: 'Add Dish'
  }))

  expect(dish.name).toBe('Rice')
  expect(dish.description).toBe('Fresh')
  expect(dish.price).toBe(150)

  expect(screen.getByRole('status').textContent)
    .toContain('Dish added successfully')

  expect(screen.getByLabelText('Dish name').value).toBe('')
})
