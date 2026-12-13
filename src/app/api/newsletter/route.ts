import { NextResponse } from 'next/server';
import { sendLead } from '@/lib/telegram';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const { email } = await request.json();

    if (!email || !EMAIL_RE.test(String(email).trim())) {
      return NextResponse.json(
        { error: 'A valid email address is required.' },
        { status: 400 }
      );
    }

    await sendLead({
      title: 'New Newsletter Subscriber',
      emoji: '📰',
      tag: 'newsletter',
      fields: { Email: String(email).trim() },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('[Newsletter Error]', error);
    return NextResponse.json(
      { error: 'Failed to subscribe.' },
      { status: 500 }
    );
  }
}
