// Keep in step with the price details shown in src/components/Cart.js
const GST_RATE = 0.05;
const DELIVERY_FEE = 49;

export const orderTotal = (items) => {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  if (subtotal === 0) return 0;
  return Math.round((subtotal * (1 + GST_RATE) + DELIVERY_FEE) * 100) / 100;
};
