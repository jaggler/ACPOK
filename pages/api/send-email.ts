// pages/api/send-email.ts (Next.js API route)
/*import { NextApiRequest, NextApiResponse } from 'next';*/
// import { NextApiRequest, NextApiResponse } from 'next/server';
/*import { NextApiRequest, NextApiResponse } from 'next';
import sgMail from '@sendgrid/mail';

// Set API key
if (process.env.SENDGRID_API_KEY) {
  sgMail.setApiKey(process.env.SENDGRID_API_KEY);
}

interface EmailRequest {
  to: string;
  subject: string;
  html: string;
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    const { to, subject, html }: EmailRequest = req.body;

    if (!to || !subject || !html) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const msg = {
      to,
      from: process.env.EMAIL_FROM || 'noreply@example.com',
      subject,
      html,
    };

    await sgMail.send(msg);
    res.status(200).json({ success: true });
  } catch (error) {
    console.error('Email sending error:', error);
    res.status(500).json({ error: 'Failed to send email' });
  }
}*/