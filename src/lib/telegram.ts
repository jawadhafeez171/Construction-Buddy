/**
 * Server-only helper that posts form submissions (leads) to Telegram.
 *
 * The same bot can serve several businesses: each site sets its own
 * BUSINESS_NAME and, optionally, its own chat or forum topic.
 *
 * Environment variables:
 *   TELEGRAM_BOT_TOKEN   required – token from @BotFather
 *   TELEGRAM_CHAT_ID     required – chat, group or channel id
 *   TELEGRAM_THREAD_ID   optional – forum topic id inside the group
 *   BUSINESS_NAME        optional – shown at the top of every message
 *   BUSINESS_EMOJI       optional – emoji before the business name
 */

const DEFAULT_BUSINESS_NAME = 'Construction Buddy';
const DEFAULT_BUSINESS_EMOJI = '🏗️';

const escapeHtml = (value: unknown): string =>
  String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

/** "Construction Buddy" -> "constructionbuddy" */
const toHashtag = (value: string): string => value.toLowerCase().replace(/[^a-z0-9_]/g, '');

/** Turn an Indian phone number into a wa.me link, or null if it doesn't look like one. */
function whatsappUrl(phone: string): string | null {
  let digits = phone.replace(/\D/g, '');
  if (digits.length === 11 && digits.startsWith('0')) digits = digits.slice(1);
  if (digits.length === 10) digits = `91${digits}`;
  return digits.length >= 11 && digits.length <= 15 ? `https://wa.me/${digits}` : null;
}

export interface Lead {
  /** e.g. "New Inquiry" */
  title: string;
  /** emoji for the lead type, e.g. "🏠" */
  emoji: string;
  /** hashtag for the lead type, e.g. "inquiry" */
  tag: string;
  /** label -> value; empty values are skipped */
  fields: Record<string, unknown>;
  /** phone numbers to offer as WhatsApp buttons */
  whatsapp?: { label: string; phone: string }[];
}

export async function sendLead(lead: Lead): Promise<void> {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  const threadId = process.env.TELEGRAM_THREAD_ID;
  const business = process.env.BUSINESS_NAME?.trim() || DEFAULT_BUSINESS_NAME;
  const businessEmoji = process.env.BUSINESS_EMOJI?.trim() || DEFAULT_BUSINESS_EMOJI;

  if (!token || !chatId) {
    throw new Error('Telegram is not configured: set TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID.');
  }

  const lines = Object.entries(lead.fields)
    .filter(([, value]) => value !== undefined && value !== null && String(value).trim() !== '')
    .map(([label, value]) => `<b>${escapeHtml(label)}:</b> ${escapeHtml(value)}`);

  const receivedAt = new Date().toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  const text = [
    `${businessEmoji} <b>${escapeHtml(business.toUpperCase())}</b> · ${lead.emoji} <b>${escapeHtml(lead.title)}</b>`,
    `#${toHashtag(business)} #${toHashtag(lead.tag)}`,
    '',
    ...lines,
    '',
    `<i>${escapeHtml(receivedAt)} IST</i>`,
  ].join('\n');

  // Telegram buttons only accept http(s) links, so calls use the phone number in
  // the message text (Telegram makes it tappable) and buttons open WhatsApp.
  const buttons = (lead.whatsapp ?? [])
    .map(({ label, phone }) => {
      const url = whatsappUrl(phone);
      return url ? { text: `💬 WhatsApp ${label}`, url } : null;
    })
    .filter((b): b is { text: string; url: string } => b !== null);

  const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: chatId,
      ...(threadId ? { message_thread_id: Number(threadId) } : {}),
      text,
      parse_mode: 'HTML',
      link_preview_options: { is_disabled: true },
      ...(buttons.length ? { reply_markup: { inline_keyboard: buttons.map((b) => [b]) } } : {}),
    }),
    cache: 'no-store',
  });

  if (!res.ok) {
    const detail = await res.text().catch(() => '');
    throw new Error(`Telegram API error ${res.status}: ${detail}`);
  }
}
