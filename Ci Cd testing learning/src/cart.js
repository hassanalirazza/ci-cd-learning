// A tiny "shopping cart" app. This is the code we will TEST.

// Adds up the price of all items in the cart.
function getTotal(items) {
  let total = 0;
  for (const item of items) {
    total = total + item.price * item.quantity;
  }
  return total;
}

// Applies a discount code. "SAVE10" gives 10% off. Unknown codes give no discount.
function applyDiscount(total, code) {
  if (code === "SAVE10") {
    return total * 0.8;
  }
  return total;
}

module.exports = { getTotal, applyDiscount };
