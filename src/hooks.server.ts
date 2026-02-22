//Intercept every request in app

import type { Handle } from '@sveltejs/kit';
import { sequence } from '@sveltejs/kit/hooks';
import { Cookies } from './consts/cookies';
import {
  getAuthUser,
  guardedRoutes,
} from '$lib/helpers/app.server';

// Extend Locals interface to include user property
declare global {
  namespace App {
    interface Locals {
      user?: Awaited<ReturnType<typeof getAuthUser>>;
    }
  }
}

// export async function handle({ event, resolve }) {

//   const response = await resolve(event);
//   return response;
// }

const Auth: Handle = async ({ event, resolve }) => {
  const authCookie = event.cookies.get(Cookies.AccessToken);

  try {
    event.locals.user = await getAuthUser(authCookie);
  } catch (error) {
    event.locals.user = null;
  }
  const response = await resolve(event);
  return response;
};

const RouteGuard: Handle = async ({ event, resolve }) => {
  await guardedRoutes(event);

  const response = await resolve(event);
  return response;
};

export const handle = sequence(Auth, RouteGuard);
