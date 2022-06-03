import { NextApiRequest, NextApiResponse } from 'next';
import nodemailer from 'nodemailer';
import Mail from 'nodemailer/lib/mailer';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { user, filename, fileUrl } = req.query;
  const message = 'Nova imagem para imprimir em anexo';
  const transporter = nodemailer.createTransport({
    port: 465,
    host: 'smtp.gmail.com',
    auth: {
      user: process.env.GMAIL_USER,
      pass: process.env.GMAIL_PASSWORD,
    },
    secure: true,
  });
  const mailData: Mail.Options = {
    from: 'uniqos@uniqos.com',
    to: process.env.MAIL_TO,
    subject: `${user} - Uniqos`,
    text: message,
    html: `<div>${message}:<br><a href="${fileUrl}" target="_blank">${filename}</a></div>`,
    attachments: [{
      filename: filename as string,
      path: fileUrl as string
    }]
  };
  try {
    const result = await transporter.sendMail(mailData)
    res.status(200).json(result);
  } catch (err) {
    res.status(500).json(err);
  }
}