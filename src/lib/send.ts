import { ORDER_EMAIL } from '../config'

export const emailReady = () => /.+@.+\..+/.test(ORDER_EMAIL)

/**
 * Sends a form to the shop owner's inbox through FormSubmit (no server needed).
 * Resolves true only when the message was accepted, so the UI never claims
 * success for an order that didn't arrive.
 */
export async function sendToOwner(subject: string, fields: Record<string, string>, replyTo?: string): Promise<boolean> {
  if (!emailReady()) {
    console.warn('ORDER_EMAIL is not set in src/config.ts — message not sent:', subject, fields)
    return false
  }
  try {
    const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(ORDER_EMAIL)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ _subject: subject, _template: 'table', _captcha: 'false', ...(replyTo ? { _replyto: replyTo } : {}), ...fields }),
    })
    if (!res.ok) return false
    const data = await res.json().catch(() => ({}))
    return data.success !== 'false' && data.success !== false
  } catch {
    return false
  }
}
