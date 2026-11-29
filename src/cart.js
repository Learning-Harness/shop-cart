export function addItem(cart, item) {
  const line = cart.find(({ id }) => id === item.id)
  if (line) {
    line.quantity += 1
    return
  }

  cart.push({ ...item })
}

export function removeItem(cart, id) {
  const index = cart.findIndex(line => line.id === id)
  cart.splice(index, 1)
}

export function cartTotal(cart) {
  return cart.reduce((total, line) => total + line.unitPrice, 0)
}
