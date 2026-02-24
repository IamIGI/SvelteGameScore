import {
  getHomeArticles,
  getMoreHomeArticles,
} from '$lib/firebase/client/articles.client';
import type {
  DocumentData,
  QueryDocumentSnapshot,
} from 'firebase/firestore';
import { writable } from 'svelte/store';

interface ArticleStoreProps {
  posts: any[];
  lastVisible:
    | QueryDocumentSnapshot<DocumentData, DocumentData>
    | {};
  loading: boolean;
}

const articleStore = writable<ArticleStoreProps>({
  posts: [],
  lastVisible: {},
  loading: false,
});

function updateArticles(data: any) {
  articleStore.update((prev) => {
    let newStore = {
      posts: [...prev.posts, ...data.posts],
      lastVisible: data.lastVisible,
      loading: false,
    };

    return newStore;
  });
}

function setLoading(state: boolean) {
  articleStore.update((prev) => {
    let newStore = { ...prev, loading: state };
    return newStore;
  });
}

export default {
  subscribe: articleStore.subscribe,
  getHomeArticles: async () => {
    //GET ARTICLES ON FIRST LOAD
    setLoading(true);
    const data = await getHomeArticles(6);
    updateArticles(data);
  },
  loadMoreArticles: async (oldVisible: any) => {
    //GET MORE ARTICLES
    setLoading(true);
    const data = await getMoreHomeArticles(3, oldVisible);
    updateArticles(data);
  },
};
