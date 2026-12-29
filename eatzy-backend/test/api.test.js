import assert from "node:assert/strict";
import { after, afterEach, before, mock, test } from "node:test";

import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

import app from "../app.js";
import Cart from "../models/Cart.js";
import MenuItem from "../models/MenuItem.js";
import Order from "../models/Order.js";
import Restaurant from "../models/Restaurant.js";
import User from "../models/User.js";

process.env.JWT_SECRET = "test-secret";

const userId = "64b000000000000000000001";
const itemId = "64b000000000000000000002";
const restaurantId = "64b000000000000000000003";
const token = jwt.sign({ id: userId }, process.env.JWT_SECRET);

let server;
let base;

before(async () => {
  mock.method(console, "error", () => {});
  server = app.listen(0);
  await new Promise((resolve) => server.once("listening", resolve));
  base = `http://127.0.0.1:${server.address().port}/api`;
});
after(() => server.close());
afterEach(() => mock.restoreAll());

const call = async (method, path, body, headers = {}) => {
  const res = await fetch(base + path, {
    method,
    headers: { "Content-Type": "application/json", ...headers },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  return { status: res.status, body: await res.json() };
};
const auth = { Authorization: `Bearer ${token}` };

test("signup without a password is refused", async () => {
  const res = await call("POST", "/auth/signup", { name: "A", email: "a@b.co" });
  assert.equal(res.status, 400);
});

test("login refuses a query object in place of an email", async () => {
  const find = mock.method(User, "findOne", async () => null);
  const res = await call("POST", "/auth/login", { email: { $gt: "" }, password: "x" });
  assert.equal(res.status, 400);
  assert.equal(find.mock.callCount(), 0);
});

test("login gives the same answer for an unknown email and a wrong password", async () => {
  mock.method(User, "findOne", async () => null);
  const unknown = await call("POST", "/auth/login", { email: "a@b.co", password: "x" });
  mock.restoreAll();
  const passwordHash = await bcrypt.hash("right", 4);
  mock.method(User, "findOne", async () => ({ _id: userId, passwordHash }));
  const wrong = await call("POST", "/auth/login", { email: "a@b.co", password: "x" });
  assert.deepEqual(unknown, wrong);
  assert.equal(wrong.status, 400);
});

test("search treats special characters as plain text", async () => {
  const find = mock.method(Restaurant, "find", () => ({ limit: async () => [] }));
  const res = await call("GET", "/restaurants/search?query=" + encodeURIComponent("pizza ("));
  assert.equal(res.status, 200);
  assert.equal(find.mock.calls[0].arguments[0].$or[0].name.$regex, "pizza \\(");
});

test("restaurant list keeps page and limit in range", async () => {
  mock.method(Restaurant, "countDocuments", async () => 0);
  mock.method(Restaurant, "find", () => ({ sort: () => ({ skip: () => ({ limit: async () => [] }) }) }));
  const res = await call("GET", "/restaurants?page=-3&limit=abc");
  assert.equal(res.status, 200);
  assert.equal(res.body.pagination.page, 1);
  assert.equal(res.body.pagination.limit, 20);
});

test("an unknown restaurant id is 404, not a server error", async () => {
  assert.equal((await call("GET", "/restaurants/abc")).status, 404);
});

test("cart and orders need a login", async () => {
  assert.equal((await call("GET", "/cart")).status, 401);
  assert.equal((await call("GET", "/orders")).status, 401);
});

test("a negative quantity never reaches the cart", async () => {
  const find = mock.method(MenuItem, "findById", async () => null);
  const res = await call("POST", "/cart", { menuItemId: itemId, quantity: -5 }, auth);
  assert.equal(res.status, 400);
  assert.equal(find.mock.callCount(), 0);
});

test("checkout stores the total the customer saw and closes the cart", async () => {
  const cart = new Cart({
    userId,
    items: [{ menuItemId: itemId, restaurantId, name: "Pizza", price: 200, quantity: 2 }],
  });
  const save = mock.method(cart, "save", async () => cart);
  mock.method(Cart, "findOne", async () => cart);
  const create = mock.method(Order, "create", async (data) => data);

  const res = await call("POST", "/orders/checkout", {}, auth);
  assert.equal(res.status, 200);
  assert.equal(create.mock.calls[0].arguments[0].totalAmount, 469); // 400 + 5% GST + 49 delivery
  assert.equal(cart.status, "ordered");
  assert.equal(save.mock.callCount(), 1);
});

test("checkout with an empty cart is refused", async () => {
  mock.method(Cart, "findOne", async () => null);
  assert.equal((await call("POST", "/orders/checkout", {}, auth)).status, 400);
});
