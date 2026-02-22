<script lang="ts">
  import { page } from '$app/state';

  interface Props {
    url: string;
    name: string;
  }

  let { url, name }: Props = $props();
</script>

<li class="nav-item">
  <a
    href={url}
    class="nav-link"
    class:active={page.url.pathname === url}>{name}</a
  >
</li>
