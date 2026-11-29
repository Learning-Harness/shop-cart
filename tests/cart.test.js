import assert from 'node:assert/strict'
import { test } from 'node:test'
import { addItem, cartTotal, removeItem } from '../src/cart.js'

test('thêm sản phẩm mới vào giỏ rỗng', () => {
  const cart = []
  const item = { id: 'coffee', unitPrice: 20_000, quantity: 2 }

  addItem(cart, item)

  assert.deepEqual(cart, [item])
})

test('cộng đủ số lượng khi thêm sản phẩm đã có', () => {
  const cart = [{ id: 'coffee', unitPrice: 20_000, quantity: 2 }]

  addItem(cart, { id: 'coffee', unitPrice: 20_000, quantity: 3 })

  assert.deepEqual(cart, [{ id: 'coffee', unitPrice: 20_000, quantity: 5 }])
})

test('giữ các sản phẩm khác mã thành các dòng riêng', () => {
  const coffee = { id: 'coffee', unitPrice: 20_000, quantity: 1 }
  const tea = { id: 'tea', unitPrice: 15_000, quantity: 1 }
  const cart = [coffee]

  addItem(cart, tea)

  assert.deepEqual(cart, [coffee, tea])
})

test('xóa toàn bộ dòng khớp mã và giữ sản phẩm còn lại', () => {
  const tea = { id: 'tea', unitPrice: 15_000, quantity: 1 }
  const cart = [{ id: 'coffee', unitPrice: 20_000, quantity: 2 }, tea]

  removeItem(cart, 'coffee')

  assert.deepEqual(cart, [tea])
})

test('giữ nguyên giỏ khi xóa mã không tồn tại', () => {
  const tea = { id: 'tea', unitPrice: 15_000, quantity: 1 }
  const cart = [tea]

  removeItem(cart, 'missing')

  assert.deepEqual(cart, [tea])
})

test('giỏ rỗng có tổng bằng 0', () => {
  assert.equal(cartTotal([]), 0)
})

test('cộng đơn giá khi mọi dòng có số lượng bằng 1', () => {
  const cart = [
    { id: 'coffee', unitPrice: 20_000, quantity: 1 },
    { id: 'tea', unitPrice: 15_000, quantity: 1 },
  ]

  assert.equal(cartTotal(cart), 35_000)
})

test('nhân đơn giá với số lượng trước khi tính tổng', () => {
  const cart = [
    { id: 'coffee', unitPrice: 20_000, quantity: 2 },
    { id: 'tea', unitPrice: 15_000, quantity: 3 },
  ]

  assert.equal(cartTotal(cart), 85_000)
})
