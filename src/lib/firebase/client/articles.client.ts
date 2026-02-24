import { DB } from './config.client';
import {
  collection,
  orderBy,
  query,
  limit,
  getDocs,
  QuerySnapshot,
  type DocumentData,
  startAfter,
} from 'firebase/firestore';

let articlesCol = collection(DB, 'articles');

export async function getHomeArticles(
  docLimit: number = 3,
) {
  try {
    const q = query(
      articlesCol,
      orderBy('created_at', 'desc'),
      limit(docLimit),
    );

    const querySnapshot = await getDocs(q);
    const posts = getMoreHelper(querySnapshot);

    return {
      ...posts,
    };
  } catch (err: any) {
    throw new Error(err);
  }
}

export async function getMoreHomeArticles(
  docLimit: number = 3,
  oldVisible: any,
) {
  try {
    if (oldVisible) {
      const q = query(
        articlesCol,
        orderBy('created_at', 'desc'),
        startAfter(oldVisible),
        limit(docLimit),
      );

      const querySnapshot = await getDocs(q);
      const posts = getMoreHelper(querySnapshot);

      return {
        ...posts,
      };
    }
  } catch (error: any) {
    throw new Error(error);
  }
}

function getMoreHelper(
  querySnapshot: QuerySnapshot<DocumentData, DocumentData>,
) {
  const lastVisible =
    querySnapshot.docs[querySnapshot.docs.length - 1];
  const posts = querySnapshot.docs.map((doc: any) => ({
    id: doc.id,
    ...doc.data(),
  }));

  return {
    lastVisible,
    posts,
  };
}
