import 'server-only';
import nodemailer, { type Transporter } from 'nodemailer';
import type { PublicShipment, ShipmentStatus } from '@/lib/shipments/types';
import { shipmentStatusLabels } from '@/lib/shipments/types';

let cachedTransporter: Transporter | null = null;

export function isEmailConfigured() {
  return Boolean(process.env.GMAIL_USER && process.env.GMAIL_APP_PASSWORD);
}

function getTransporter(): Transporter | null {
  if (!isEmailConfigured()) return null;

  if (!cachedTransporter) {
    cachedTransporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD,
      },
    });
  }

  return cachedTransporter;
}

function trackingUrl(trackingId: string) {
  const baseUrl = process.env.BASE_URL || 'https://www.apexwhips.co.uk';
  return `${baseUrl.replace(/\/$/, '')}/track/${trackingId}`;
}

const STATUS_BADGE_COLORS: Record<ShipmentStatus, { bg: string; text: string }> = {
  created: { bg: '#f3f4f6', text: '#374151' },
  in_transit: { bg: '#fff7ed', text: '#c2410c' },
  onhold: { bg: '#fffbeb', text: '#b45309' },
  delivered: { bg: '#ecfdf5', text: '#047857' },
  cancelled: { bg: '#fef2f2', text: '#b91c1c' },
};

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function detailRow(label: string, value: string) {
  return `
    <tr>
      <td style="padding:10px 0;border-top:1px solid #f0f0f1;color:#9ca3af;font-size:12px;font-weight:800;text-transform:uppercase;letter-spacing:0.08em;white-space:nowrap;">${label}</td>
      <td style="padding:10px 0;border-top:1px solid #f0f0f1;color:#111827;font-size:14px;font-weight:700;text-align:right;">${escapeHtml(value)}</td>
    </tr>
  `;
}

export async function sendShipmentStatusEmail(
  shipment: PublicShipment,
  event: 'created' | 'status_update'
) {
  const transporter = getTransporter();
  if (!transporter) {
    console.warn('Shipment email skipped: GMAIL_USER/GMAIL_APP_PASSWORD not configured.');
    return;
  }

  const latestEntry = shipment.statusHistory[0];
  const statusLabel = shipmentStatusLabels[shipment.currentStatus];
  const badgeColor = STATUS_BADGE_COLORS[shipment.currentStatus];
  const url = trackingUrl(shipment.trackingId);
  const isCreated = event === 'created';
  const subject = isCreated
    ? `Order confirmed — ${shipment.trackingId}`
    : `Order update: ${statusLabel} — ${shipment.trackingId}`;
  const headline = isCreated
    ? `Thanks for your order, ${shipment.customerName}.`
    : `Hi ${shipment.customerName}, your order status changed.`;
  const intro = isCreated
    ? `We've created your order for <strong>${escapeHtml(shipment.product)}</strong> and will keep you posted as it moves.`
    : `Your order for <strong>${escapeHtml(shipment.product)}</strong> is now <strong>${statusLabel}</strong>.`;

  const text = [
    headline,
    '',
    isCreated
      ? `We've created your order for ${shipment.product} and will keep you posted as it moves.`
      : `Your order for ${shipment.product} is now: ${statusLabel}.`,
    latestEntry?.note ? `\n"${latestEntry.note}"` : '',
    '',
    '----------------------------------------',
    `Tracking ID:   ${shipment.trackingId}`,
    `Product:       ${shipment.product}`,
    `Delivering to: ${shipment.destinationTown}`,
    shipment.carrier ? `Carrier:       ${shipment.carrier}` : '',
    '----------------------------------------',
    '',
    `Track your order: ${url}`,
    '',
    'Questions? Just reply to this email.',
    '',
    '— The ApexWhips Team',
  ]
    .filter((line) => line !== '')
    .join('\n');

  const html = `
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f3f4f6;padding:32px 12px;font-family:'Segoe UI',Arial,sans-serif;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;background:#ffffff;border-radius:20px;overflow:hidden;box-shadow:0 1px 4px rgba(15,23,42,0.08);">
          <tr>
            <td style="background:#0f172a;padding:26px 32px;">
              <span style="color:#f97316;font-size:20px;vertical-align:middle;">&#9889;</span>
              <span style="color:#ffffff;font-size:19px;font-weight:900;letter-spacing:-0.01em;text-transform:uppercase;font-style:italic;vertical-align:middle;">&nbsp;ApexWhips</span>
            </td>
          </tr>
          <tr>
            <td style="padding:36px 32px 8px;">
              <p style="margin:0 0 6px;color:#9ca3af;font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:0.14em;">
                ${isCreated ? 'Order confirmation' : 'Order update'}
              </p>
              <h1 style="margin:0 0 16px;color:#0f172a;font-size:22px;line-height:1.3;font-weight:900;">${escapeHtml(headline)}</h1>
              <p style="margin:0 0 20px;color:#374151;font-size:14px;line-height:1.6;">${intro}</p>

              <span style="display:inline-block;padding:8px 16px;border-radius:999px;background:${badgeColor.bg};color:${badgeColor.text};font-size:12px;font-weight:800;text-transform:uppercase;letter-spacing:0.08em;">
                ${statusLabel}
              </span>

              ${
                latestEntry?.note
                  ? `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:20px;">
                      <tr>
                        <td style="background:#f9fafb;border-left:3px solid #f97316;border-radius:8px;padding:14px 16px;color:#374151;font-size:14px;line-height:1.6;font-style:italic;">
                          &ldquo;${escapeHtml(latestEntry.note)}&rdquo;
                        </td>
                      </tr>
                    </table>`
                  : ''
              }

              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:24px;border-collapse:collapse;">
                ${detailRow('Tracking ID', shipment.trackingId)}
                ${detailRow('Product', shipment.product)}
                ${detailRow('Delivering to', shipment.destinationTown)}
                ${shipment.carrier ? detailRow('Carrier', shipment.carrier) : ''}
              </table>

              <table role="presentation" cellpadding="0" cellspacing="0" style="margin:28px 0 8px;">
                <tr>
                  <td style="border-radius:12px;background:#f97316;">
                    <a href="${url}" style="display:inline-block;padding:14px 28px;color:#ffffff;font-size:13px;font-weight:800;text-transform:uppercase;letter-spacing:0.08em;text-decoration:none;">
                      Track your order
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="background:#f9fafb;padding:20px 32px;border-top:1px solid #e5e7eb;">
              <p style="margin:0;color:#6b7280;font-size:12px;line-height:1.6;">
                Questions about your order? Just reply to this email and we'll help you out.
              </p>
              <p style="margin:10px 0 0;color:#9ca3af;font-size:11px;">
                &copy; ApexWhips &middot; Automated message for order ${shipment.trackingId}
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
  `;

  try {
    await transporter.sendMail({
      from: `"ApexWhips" <${process.env.GMAIL_USER}>`,
      to: shipment.customerEmail,
      subject,
      text,
      html,
    });
  } catch (error) {
    console.error('Failed to send shipment status email', error);
  }
}
