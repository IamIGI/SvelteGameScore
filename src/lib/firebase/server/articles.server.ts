import type { ArticleData } from '$lib/components/Forms/article.schema';
import { DB } from './firebase.server';
import admin from 'firebase-admin';
import { getUser } from './user.server';
import { error } from '@sveltejs/kit';

let articlesCol = DB.collection(`articles`);

export async function createArticle(
  article: ArticleData,
  userID: string,
) {
  const newArticle = await articlesCol.add({
    ...article,
    owner: userID,
    created_at: admin.firestore.Timestamp.now().seconds,
  });

  return newArticle;
}

export async function getUserArticles(userID: string) {
  const query = await articlesCol
    .orderBy('created_at', 'desc')
    .where('owner', '==', userID)
    .get();

  const articles = query.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));

  return articles;
}

export async function getArticleById(id: string) {
  const doc = await articlesCol.doc(id).get();

  if (doc.exists) {
    const article = doc.data();
    const owner = await getUser(article!.owner);

    return { id: doc.id, ...article, owner: { ...owner } };
  }
}

export async function updateArticle(
  id: string,
  data: ArticleData,
  userId: string,
) {
  //EXTRA
  const article = await getArticleById(id);

  if (!article || article.owner.uid !== userId) {
    throw error(403, { message: 'Access denied!' });
  }

  const articleRef = await articlesCol.doc(id);
  //@ts-ignore
  await articleRef.update(data);
}
