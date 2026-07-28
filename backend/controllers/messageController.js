import Message from '../models/Message.js';
import sendEmail from '../utils/sendEmail.js';

export async function createMessage(req, res) {
  const { name, email, subject, message } = req.body;
  const doc = await Message.create({ name, email, subject, message });

  // Best-effort notification — never blocks or fails the API response.
  sendEmail({
    to: process.env.CONTACT_RECEIVER_EMAIL,
    subject: `New portfolio message: ${subject}`,
    html: `<p><strong>${name}</strong> (${email}) wrote:</p><p>${message}</p>`,
  }).catch(() => {});

  res.status(201).json({ data: doc, message: 'Message sent successfully.' });
}

export async function getMessages(req, res) {
  const messages = await Message.find().sort({ createdAt: -1 });
  res.json({ data: messages });
}

export async function deleteMessage(req, res) {
  const doc = await Message.findByIdAndDelete(req.params.id);
  if (!doc) return res.status(404).json({ message: 'Message not found.' });
  res.json({ message: 'Deleted.' });
}
