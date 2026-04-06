import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { name, email, subject, message } = await req.json();

    if (!name || !email || !message) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const apiKey = process.env.BREVO_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: 'Email service not configured' }, { status: 500 });
    }

    const emailSubject = subject ? `Contact Form: ${subject}` : `New Contact from ${name}`;

    // Email to site owner
    const ownerHtmlContent = `
      <html>
        <body style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; color: #333;">
          <h2 style="color: #7c3aed; border-bottom: 2px solid #7c3aed; padding-bottom: 10px;">New Contact Form Submission</h2>
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 10px 0; font-weight: bold; width: 100px;">Name:</td>
              <td style="padding: 10px 0;">${name}</td>
            </tr>
            <tr>
              <td style="padding: 10px 0; font-weight: bold;">Email:</td>
              <td style="padding: 10px 0;"><a href="mailto:${email}" style="color: #7c3aed;">${email}</a></td>
            </tr>
            ${subject ? `<tr><td style="padding: 10px 0; font-weight: bold;">Subject:</td><td style="padding: 10px 0;">${subject}</td></tr>` : ''}
            <tr>
              <td style="padding: 10px 0; font-weight: bold; vertical-align: top;">Message:</td>
              <td style="padding: 10px 0; white-space: pre-wrap;">${message}</td>
            </tr>
          </table>
        </body>
      </html>
    `;

    // Confirmation email to the user
    const confirmationHtmlContent = `
      <html>
        <body style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; color: #333; background-color: #f9f9f9;">
          <div style="background: #fff; border-radius: 12px; padding: 32px; box-shadow: 0 2px 12px rgba(0,0,0,0.06);">
            <h2 style="color: #7c3aed; border-bottom: 2px solid #7c3aed; padding-bottom: 10px; margin-top: 0;">Thanks for reaching out, ${name}!</h2>
            <p style="color: #555; line-height: 1.6;">I've received your message and will get back to you within <strong>24 hours</strong>.</p>
            <p style="color: #555; line-height: 1.6;">Here's a copy of what you sent:</p>
            <div style="background: #f4f0ff; border-left: 4px solid #7c3aed; border-radius: 6px; padding: 16px; margin: 20px 0;">
              ${subject ? `<p style="margin: 0 0 8px 0;"><strong>Subject:</strong> ${subject}</p>` : ''}
              <p style="margin: 0; white-space: pre-wrap; color: #444;">${message}</p>
            </div>
            <p style="color: #555; line-height: 1.6;">In the meantime, feel free to connect with me on <a href="https://linkedin.com" style="color: #7c3aed;">LinkedIn</a> or check out my work on <a href="https://github.com" style="color: #7c3aed;">GitHub</a>.</p>
            <p style="color: #555; margin-bottom: 0;">Best,<br/><strong>Venu</strong></p>
          </div>
          <p style="text-align: center; color: #aaa; font-size: 12px; margin-top: 20px;">You're receiving this because you submitted a contact form at venu.us</p>
        </body>
      </html>
    `;

    // Send notification to site owner
    const ownerResponse = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: {
        'accept': 'application/json',
        'api-key': apiKey,
        'content-type': 'application/json',
      },
      body: JSON.stringify({
        sender: { name: name, email: 'info@venu.us' },
        to: [{ email: 'info@venu.us', name: 'Venu' }],
        replyTo: { email: email, name: name },
        subject: emailSubject,
        htmlContent: ownerHtmlContent,
      }),
    });

    if (!ownerResponse.ok) {
      const errorData = await ownerResponse.json();
      return NextResponse.json(
        { error: errorData.message || 'Failed to send email' },
        { status: ownerResponse.status }
      );
    }

    // Send confirmation email to the user
    await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: {
        'accept': 'application/json',
        'api-key': apiKey,
        'content-type': 'application/json',
      },
      body: JSON.stringify({
        sender: { name: 'Venu', email: 'info@venu.us' },
        to: [{ email: email, name: name }],
        subject: `Got your message — I'll be in touch soon!`,
        htmlContent: confirmationHtmlContent,
      }),
    });

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
