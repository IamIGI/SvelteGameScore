import { AUTH } from '$lib/firebase/server/firebase.server';
import { json } from '@sveltejs/kit';
import { Cookies } from '../../../../consts/cookies.js';

export async function GET({ cookies }) {
  cookies.delete(Cookies.AccessToken, { path: '/' });
  return json({ message: 'success' }, { status: 200 });
}

export async function POST({ request, cookies }) {
  try {
    const { token, email } = await request.json();
    const verify = await AUTH.verifyIdToken(
      token ?? '',
      true,
    );

    if (verify.email === email) {
      //EXTRA LAYER
      cookies.set(Cookies.AccessToken, token, {
        maxAge: verify.exp,
        path: '/',
      });

      return json({ message: 'success' }, { status: 200 });
    }

    return json({ message: 'Bad token' }, { status: 403 });
  } catch (error) {}
  return json({ message: 'Bad token' }, { status: 403 });
}
