import { onAuthStateChanged } from 'firebase/auth';
import { AUTH } from '$lib/firebase/client/config.client';
import { browser } from '$app/environment';
import { readable } from 'svelte/store';

interface AuthStore {
  isAuth: boolean;
  uid: string | null;
  email: string | null;
}

const DEFAULTS = { isAuth: false, uid: null, email: null };

export default readable<AuthStore>(DEFAULTS, (set) => {
  if (browser) {
    onAuthStateChanged(AUTH, (user) => {
      if (user) {
        set({
          isAuth: true,
          uid: user.uid,
          email: user.email,
        });
      } else {
        set(DEFAULTS);
      }
    });
  }
});
