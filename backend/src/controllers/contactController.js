import pool from '../config/db.js';

export async function createContactMessage(req, res) {
  const { name, email, message } = req.body || {};
  if (!name || !email || !message) {
    return res.status(400).json({ message: 'Name, email, and message are required.' });
  }
  const cleanName = String(name).trim();
  const cleanEmail = String(email).trim();
  const cleanMessage = String(message).trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (cleanName.length < 2 || cleanName.length > 100) {
    return res.status(400).json({ message: 'Name must be between 2 and 100 characters.' });
  }
  if (!emailPattern.test(cleanEmail) || cleanEmail.length > 255) {
    return res.status(400).json({ message: 'Enter a valid email address.' });
  }
  if (cleanMessage.length < 10 || cleanMessage.length > 5000) {
    return res.status(400).json({ message: 'Message must be between 10 and 5000 characters.' });
  }
  try {
    await pool.execute(
      'INSERT INTO contact_messages (name, email, message) VALUES (?, ?, ?)',
      [cleanName, cleanEmail, cleanMessage]
    );
    return res.status(201).json({ message: 'Message saved successfully.' });
  } catch (error) {
    console.error('Contact form database error:', error.message);
    return res.status(500).json({ message: 'Unable to save your message right now.' });
  }
}
