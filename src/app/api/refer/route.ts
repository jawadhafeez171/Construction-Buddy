import { NextResponse } from 'next/server';
import { sendLead } from '@/lib/telegram';

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const { yourName, yourContact, friendName, friendContact, buildType, plotSize, notes } = data;

    if (!yourName || !yourContact || !friendName || !friendContact) {
      return NextResponse.json(
        { error: 'All required referral fields must be provided.' },
        { status: 400 }
      );
    }

    await sendLead({
      title: 'New Referral',
      emoji: '🤝',
      tag: 'referral',
      fields: {
        'Referred by': yourName,
        'Referrer contact': yourContact,
        'Friend name': friendName,
        'Friend contact': friendContact,
        'Build type': buildType,
        'Plot size': plotSize,
        Notes: notes || 'None',
      },
      whatsapp: [
        { label: `friend (${String(friendName).split(' ')[0]})`, phone: String(friendContact) },
        { label: `referrer (${String(yourName).split(' ')[0]})`, phone: String(yourContact) },
      ],
    });

    return NextResponse.json({
      success: true,
      message: 'Referral registered successfully.',
    });
  } catch (error) {
    console.error('[Referral Error]', error);
    return NextResponse.json(
      { error: 'Failed to process referral registration.' },
      { status: 500 }
    );
  }
}
