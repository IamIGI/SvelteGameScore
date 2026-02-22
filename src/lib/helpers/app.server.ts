import { AUTH } from '$lib/firebase/server/firebase.server';
import { redirect, type RequestEvent } from '@sveltejs/kit';

export const getAuthUser = async (
  userToken: string | undefined,
) => {
  if (!userToken) return null;

  try {
    const verifiedUser = await AUTH.verifyIdToken(
      userToken,
      true,
    );
    const user = await AUTH.getUser(verifiedUser.uid);

    return {
      id: user.uid,
      email: user.email,
    };
  } catch (error) {
    return null;
  }
};

export const guardedRoutes = async (
  event: RequestEvent<Record<string, never>>,
) => {
  console.log(event.url.pathname);
  console.log(event.locals.user);

  //sign in route
  if (event.url.pathname === '/signin') {
    if (event.locals.user) {
      //when authenticated
      throw redirect(302, '/');
    }
  }

  //auth guard
  if (event.url.pathname.match('/dashboard')) {
    if (!event.locals.user) {
      //when no authenticated
      throw redirect(302, '/signin');
    }
  }
};
