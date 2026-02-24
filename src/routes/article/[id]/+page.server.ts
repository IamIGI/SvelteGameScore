//@ts-nocheck
import { getArticleById } from '$lib/firebase/server/articles.server';
import { error } from '@sveltejs/kit';

export async function load({ params, locals }) {
  const article = await getArticleById(params.id);
  let admin = false;

  if (!article) {
    throw error(404, { message: 'No articles found' });
  }

  /// IF USER OWNS RESOURCE
  if (article.owner.uid === locals?.user?.id) {
    admin = true;
  }

  return {
    article,
    admin,
  };
}
