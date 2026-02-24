import schemaValidation from '$lib/components/Forms/profile.schema.js';
import {
  getUser,
  updateCurrentUser,
} from '$lib/firebase/server/user.server.js';
import { fail } from '@sveltejs/kit';

export async function load({ locals }) {
  const user = await getUser(locals.user?.id!);
  console.log('t1: load: user: ', user);
  return {
    user,
  };
}

export const actions = {
  default: async ({ request, locals, params }) => {
    const formData = await request.formData();
    const user = await schemaValidation(formData);
    if (!user.success) {
      return fail(422, user);
    }

    // FIREBASE UPDATE USER
    await updateCurrentUser(user.data, locals.user?.id!);

    return {
      success: true,
    };
  },
};
