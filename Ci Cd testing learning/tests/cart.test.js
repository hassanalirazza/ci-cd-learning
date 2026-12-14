// These are our automated test cases - just like test cases you write as a QA,
// but written in code so a computer can run them in seconds.
const test = require("node:test");
const assert = require("node:assert");
const { getTotal, applyDiscount } = require("../src/cart.js");

test("empty cart costs 0", () => {
  assert.strictEqual(getTotal([]), 0);
});

test("total adds price x quantity for each item", () => {
  const items = [
    { name: "Pen", price: 2, quantity: 3 },   // 6
    { name: "Book", price: 10, quantity: 1 }, // 10
  ];
  assert.strictEqual(getTotal(items), 16);
});

test("SAVE10 gives 10% off", () => {
  assert.strictEqual(applyDiscount(100, "SAVE10"), 90);
});

test("unknown discount code gives no discount", () => {
  assert.strictEqual(applyDiscount(100, "FAKECODE"), 100);
});
