import { AUTH, DB } from './config.client';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth';
import { setDoc, doc } from 'firebase/firestore';
import { goto } from '$app/navigation';
import { addToast } from '$lib/components/utils/Toaster.svelte';
import errorCodes from '../errorCodes';

export interface UserPayload {
  email: string;
  password: string;
}

export interface User {
  uid: string;
  email: string | null;
}

export async function registerUser({
  email,
  password,
}: UserPayload): Promise<void> {
  try {
    //Register User
    const request = await createUserWithEmailAndPassword(
      AUTH,
      email,
      password,
    );

    //Add user to firestore
    await addUserToFirestore(request.user);

    //Show toast
    addToast({
      data: { title: 'success', description: 'Welcome !!' },
    });

    //redirect
    await authRedirect('/', request.user.uid);
  } catch (e: any) {
    //Show toast
    addToast({
      data: {
        title: 'error',
        description: errorCodes(e.code),
      },
    });
    throw new Error(e);
  }
}

export async function signInUser({
  email,
  password,
}: UserPayload) {
  try {
    const request = await signInWithEmailAndPassword(
      AUTH,
      email,
      password,
    );

    //SHOW TOAST
    addToast({
      data: {
        title: 'success',
        description: 'Welcome back',
      },
    });

    //redirect
    await authRedirect('/', request.user.uid);
  } catch (e: any) {
    addToast({
      data: {
        title: 'error',
        description: errorCodes(e.code),
      },
    });
    throw new Error(e);
  }
}

export async function addUserToFirestore(user: User) {
  try {
    const newUser = {
      uid: user.uid,
      email: user.email,
      firstname: '',
      lastname: '',
    };
    await setDoc(doc(DB, 'users', user.uid), newUser);
  } catch (e: any) {
    throw new Error(e);
  }
}

export async function logout() {
  await signOut(AUTH);
  await fetch('/api/auth/token');
  await authRedirect('/');
  addToast({
    data: {
      title: 'success',
      description: 'See you next time',
    },
  });
}

export async function authRedirect(
  url: string,
  userId: string | null = null,
) {
  await setAccessToken(); //SET TOKEN from SERVER
  await goto(url);
}

export async function setAccessToken() {
  // GET USER TOKEN and EMAIL
  const user = AUTH.currentUser;
  if (!user) {
    return;
  }

  // REFRESH
  const token = await user.getIdToken(true);

  // POST TO SERVER
  await fetch('/api/auth/token', {
    method: 'POST',
    body: JSON.stringify({ token, email: user.email }),
  });
}
