import type { Order } from './orders';
import { formatPrice } from '@/data/products';
import { SUPPORT_EMAIL } from './config';

/**
 * Transactional email via Resend's HTTP API. Without an API key this logs and
 * returns — a webhook must never fail because email is unconfigured.
 */

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function lineRows(order: Order): string {
  return order.lines
    .map(
      (line) =>
        `<tr><td style="padding:6px 0">${escapeHtml(line.name)}${
          line.shadeName ? ` — ${escapeHtml(line.shadeName)}` : ''
        }${line.lengthLabel ? ` ${escapeHtml(line.lengthLabel)}` : ''}${
          line.curl ? ` ${escapeHtml(line.curl)}` : ''
        } × ${line.quantity}</td><td align="right" style="padding:6px 0">${formatPrice(
          line.lineTotal,
          order.currency
        )}</td></tr>`
    )
    .join('');
}

async function send(to: string, subject: string, html: string): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM;

  if (!apiKey || !from) {
    console.info(`[email] skipped (not configured): "${subject}" → ${to}`);
    return false;
  }

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ from, to, subject, html }),
    });
    if (!response.ok) {
      console.error(`[email] Resend rejected "${subject}": ${response.status}`);
      return false;
    }
    return true;
  } catch (error) {
    console.error('[email] send failed:', error);
    return false;
  }
}

export async function sendOrderConfirmation(order: Order): Promise<boolean> {
  const subject = `Order ${order.id} confirmed — CopyCat Hair Extensions`;
  const html = `
    <div style="font-family:Georgia,serif;color:#272726;max-width:560px">
      <h1 style="font-size:22px;font-weight:400">Thank you, ${escapeHtml(order.customer.name)}</h1>
      <p>Your payment has cleared and order <strong>${escapeHtml(order.id)}</strong> is confirmed.</p>
      <table style="width:100%;border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px">
        ${lineRows(order)}
        <tr><td style="padding-top:8px;border-top:1px solid #e8d6c4">Subtotal</td><td align="right" style="padding-top:8px;border-top:1px solid #e8d6c4">${formatPrice(order.subtotal, order.currency)}</td></tr>
        <tr><td>Delivery</td><td align="right">${order.shipping === 0 ? 'Free' : formatPrice(order.shipping, order.currency)}</td></tr>
        <tr><td><strong>Total incl. VAT</strong></td><td align="right"><strong>${formatPrice(order.total, order.currency)}</strong></td></tr>
      </table>
      <p>Shipping to: ${escapeHtml(order.customer.address)}, ${escapeHtml(order.customer.country)}</p>
      <p>We dispatch from Ireland within 1–2 working days. Reply to this email with any questions.</p>
      <p style="color:#636360;font-size:12px">CopyCat Hair Extensions · ${SUPPORT_EMAIL}</p>
    </div>`;

  return send(order.customer.email, subject, html);
}

export async function sendOwnerNewOrder(order: Order): Promise<boolean> {
  const owner = process.env.OWNER_EMAIL;
  if (!owner) {
    console.info(`[email] owner notification skipped: ${order.id}`);
    return false;
  }

  const subject = `New paid order ${order.id} — ${formatPrice(order.total, order.currency)}`;
  const html = `
    <div style="font-family:Arial,sans-serif;color:#272726;max-width:560px">
      <h1 style="font-size:20px">New paid order ${escapeHtml(order.id)}</h1>
      <p>${escapeHtml(order.customer.salon)} — ${escapeHtml(order.customer.name)}<br/>
      ${escapeHtml(order.customer.email)}${order.customer.phone ? ` · ${escapeHtml(order.customer.phone)}` : ''}</p>
      <table style="width:100%;border-collapse:collapse;font-size:14px">${lineRows(order)}</table>
      <p><strong>Total ${formatPrice(order.total, order.currency)}</strong></p>
      <p>Deliver to: ${escapeHtml(order.customer.address)}, ${escapeHtml(order.customer.country)}</p>
      ${order.customer.notes ? `<p>Notes: ${escapeHtml(order.customer.notes)}</p>` : ''}
    </div>`;

  return send(owner, subject, html);
}
