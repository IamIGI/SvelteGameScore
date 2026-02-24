<script>
  import Loader from '$lib/components/utils/loader.svelte';
  import articlesStore from '$lib/stores/articles.store';
  import { onMount } from 'svelte';

  onMount(async () => {
    if (!$articlesStore?.posts?.length) {
      await articlesStore.getHomeArticles();
    }
  });
</script>

{#if $articlesStore?.posts?.length <= 0}
  <Loader />
{:else}
  <div class="row">
    {#each $articlesStore.posts as item}
      <div class="col-sm-6 col-lg-4 mb-4">
        <div class="card">
          <div class="card-body">
            <h5 class="card-title">{item.title}</h5>
            <p class="card-text">{item.description}</p>
            <a
              href="/article/{item.id}"
              class="btn btn-outline-primary"
              >Read article</a
            >
          </div>
        </div>
      </div>
    {/each}
  </div>

  <div class="mt-4 mb-4">
    <hr />
    {#if $articlesStore.lastVisible}
      <button
        class="btn btn-primary"
        disabled={$articlesStore.loading}
        onclick={() =>
          articlesStore.loadMoreArticles(
            $articlesStore.lastVisible,
          )}
      >
        {#if $articlesStore.loading}
          ...loading
        {:else}
          Load more
        {/if}
      </button>
    {/if}
  </div>
{/if}

<h1>Welcome to SvelteKit</h1>
<p>
  Visit <a href="https://svelte.dev/docs/kit"
    >svelte.dev/docs/kit</a
  > to read the documentation
</p>

<a href="/dashboard">Dash</a>
<a href="/signin">Signin</a>
