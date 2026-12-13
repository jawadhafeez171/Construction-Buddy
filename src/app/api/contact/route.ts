import { NextResponse } from 'next/server';
import { sendLead } from '@/lib/telegram';

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const { name, phone, package: selectedPackage, area, cost } = data;

    if (!name || !phone) {
      return NextResponse.json(
        { error: 'Name and phone are required.' },
        { status: 400 }
      );
    }

    await sendLead({
      title: 'New Inquiry',
      emoji: '🏠',
      tag: 'inquiry',
      fields: {
        Name: name,
        Phone: phone,
        Package: selectedPackage || 'Not specified',
        Area: area ? `${area} sqft` : 'Not specified',
        'Estimated cost': cost || 'Not specified',
      },
      whatsapp: [{ label: String(name).split(' ')[0], phone: String(phone) }],
    });

    return NextResponse.json({
      success: true,
      message: 'Inquiry received successfully.',
    });
  } catch (error) {
    console.error('[Inquiry Error]', error);
    return NextResponse.json(
      { error: 'Failed to process inquiry.' },
      { status: 500 }
    );
  }
}
