<script lang="ts">
  import Nav from '$lib/components/Navigation/Nav.svelte';
  import Loader from '$lib/components/utils/loader.svelte';
  import Toaster from '$lib/components/utils/Toaster.svelte';
  import { setAccessToken } from '$lib/firebase/client/auth.client.js';

  import { onMount } from 'svelte';
  let { children, data } = $props();

  let loading = $state(true);
  onMount(async () => {
    const user = await data.getAuthUser();
    await setAccessToken();
    loading = false;
  });
</script>

{#if loading}
  <Loader />
{:else}
  <main>
    <Nav />
    <div class="container">
      {@render children()}
    </div>
    <Toaster />
  </main>
{/if}
