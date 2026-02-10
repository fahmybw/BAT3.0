import { Resend } from 'resend';

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

export async function sendEmail(to: string, subject: string, html: string) {
  if (resend) {
    await resend.emails.send({ from: process.env.EMAIL_FROM || 'BAT <onboarding@resend.dev>', to, subject, html });
  } else {
    console.log('[EMAIL MOCK]', { to, subject, html });
  }
}
