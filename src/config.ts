/**
 * Shop settings — the only file you need to edit to start taking orders.
 *
 * ORDER_EMAIL: where orders, bookings and contact messages are sent.
 *   You can also set it on Vercel as the environment variable VITE_ORDER_EMAIL.
 *   The very first order triggers a one-time activation email from FormSubmit —
 *   click the link in it, and every order after that arrives in your inbox.
 *
 * Payment handles: shown to the customer after they place an order, so they know
 * where to send payment. Replace the placeholders with your real details.
 */
export const ORDER_EMAIL: string = import.meta.env.VITE_ORDER_EMAIL || ''

export const PAYMENT_DETAILS = {
  paypal: 'paypal.me/your-shop', // your PayPal.Me link or PayPal email
  zelle: 'payments@your-shop.com', // email or phone registered with Zelle
  chime: '$YourChimeSign', // your Chime $ChimeSign
}
