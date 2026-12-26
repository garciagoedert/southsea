import type { IncomingMessage, ServerResponse } from 'node:http';
import { getAdminAuth, getAdminDb } from './_firebase-admin';

interface VercelRequest extends IncomingMessage {
  body?: { email?: string; password?: string } | string;
}

interface VercelResponse extends ServerResponse {
  status(code: number): VercelResponse;
  json(data: unknown): void;
}

function setCors(res: VercelResponse): void {
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
}

export default async function handler(req: VercelRequest, res: VercelResponse): Promise<void> {
  setCors(res);

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method Not Allowed' });
    return;
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
    const email = String(body.email || '').trim().toLowerCase();
    const password = String(body.password || '');

    if (!email || !password) {
      res.status(400).json({ error: 'Informe e-mail e senha.' });
      return;
    }

    const db = getAdminDb();
    const snap = await db
      .collection('users')
      .where('email', '==', email)
      .where('password', '==', password)
      .limit(1)
      .get();

    if (snap.empty) {
      res.status(401).json({ error: 'Credenciais inválidas.' });
      return;
    }

    const adminAuth = getAdminAuth();
    let userRecord;
    try {
      userRecord = await adminAuth.getUserByEmail(email);
    } catch (err: unknown) {
      const code = (err as { code?: string })?.code;
      if (code === 'auth/user-not-found') {
        userRecord = await adminAuth.createUser({
          email,
          emailVerified: true,
        });
      } else {
        throw err;
      }
    }

    const customToken = await adminAuth.createCustomToken(userRecord.uid, {
      email,
    });

    res.status(200).json({ token: customToken, uid: userRecord.uid, email });
  } catch (error) {
    console.error('Erro em auth-sync:', error);
    res.status(500).json({ error: 'Falha ao sincronizar autenticação.' });
  }
}
