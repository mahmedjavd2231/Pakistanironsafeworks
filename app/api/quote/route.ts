import { NextResponse } from 'next/server';
import { QuoteInputSchema } from '@/lib/schema';
import { Resend } from 'resend';

export async function POST(request: Request) {
  try {
    const json = await request.json();

    // Check honeypot field
    if (json.website && json.website.length > 0) {
      // Quietly reject bot submissions
      return NextResponse.json({ ok: true, message: 'Received' });
    }

    // Validate with Zod
    const result = QuoteInputSchema.safeParse(json);
    if (!result.success) {
      return NextResponse.json(
        { ok: false, errors: result.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const lead = result.data;

    // Send email via Resend if API key is provided, or log to server console
    const resendApiKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.QUOTE_TO_EMAIL;
    const fromEmail = process.env.QUOTE_FROM_EMAIL || 'quotes@pakistanironsafeworks.com';

    console.log('=== NEW QUOTE LEAD RECEIVED ===');
    console.log(JSON.stringify(lead, null, 2));

    if (resendApiKey && toEmail) {
      try {
        const resend = new Resend(resendApiKey);
        await resend.emails.send({
          from: `PISW Leads <${fromEmail}>`,
          to: toEmail,
          subject: `New Safe Quotation Request from ${lead.name} (${lead.phone})`,
          text: `
Name: ${lead.name}
Phone: ${lead.phone}
Email: ${lead.email || 'N/A'}
City: ${lead.city}
Looking for: ${lead.need}
Quantity: ${lead.quantity}
Lock: ${lead.lock || 'Not specified'}
Dimensions: ${lead.size?.h ? `${lead.size.h}×${lead.size.w}×${lead.size.d} ${lead.size.unit}` : 'Not specified'}
Message: ${lead.message || 'None'}
          `,
        });
      } catch (emailErr) {
        console.error('Failed to send Resend email:', emailErr);
      }
    }

    return NextResponse.json({ ok: true });
  } catch (err: any) {
    console.error('Quote API error:', err);
    return NextResponse.json(
      { ok: false, message: 'Server error processing quote' },
      { status: 500 }
    );
  }
}
