import { Router } from 'express';
import { EmailAlreadyRegisteredError, registerUser } from '../services/users-services.js';

const router = Router();

function validateRegisterBody({ name, email, password }) {
  if (typeof name !== 'string' || name.trim() === '') return 'Name wajib diisi';
  if (name.trim().length > 255) return 'Name maksimal 255 karakter';
  if (typeof email !== 'string' || email.trim() === '') return 'Email wajib diisi';
  if (email.trim().length > 255) return 'Email maksimal 255 karakter';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return 'Format email tidak valid';
  if (typeof password !== 'string' || password === '') return 'Password wajib diisi';
  if (Buffer.byteLength(password) > 72) return 'Password maksimal 72 byte';
  return null;
}

router.post('/', async (req, res) => {
  const body = req.body ?? {};

  const validationError = validateRegisterBody(body);
  if (validationError) {
    return res.status(400).json({ error: validationError });
  }

  try {
    await registerUser({
      name: body.name.trim(),
      email: body.email.trim().toLowerCase(),
      password: body.password,
    });
    return res.status(201).json({ data: 'success' });
  } catch (err) {
    if (err instanceof EmailAlreadyRegisteredError) {
      return res.status(409).json({ error: err.message });
    }
    // Jangan log seluruh err: error Drizzle memuat parameter query, termasuk hash password
    console.error('Gagal registrasi user:', err.cause?.message ?? err.message);
    return res.status(500).json({ error: 'Terjadi kesalahan pada server' });
  }
});

export default router;
