<script>
  import authStore from '$lib/stores/auth.store';
  import { page } from '$app/state';
  import NavItem from './NavItem.svelte';
  import { logout } from '$lib/firebase/client/auth.client';

  authStore.subscribe((d) => console.log(d));
</script>

<header>
  <div class="container">
    <header
      class="d-flex flex-wrap justify-content-center py-3 mb-2 border-bottom"
    >
      <a
        href="/"
        class="d-flex align-items-center mb-3 mb-md-0 me-md-auto text-dark text-decoration-none"
      >
        <span class="fs-4">Gamescore</span>
      </a>

      <ul class="nav nav-pills">
        <NavItem url="/" name="Home" />
        <NavItem url="/dashboard" name="Dashboard" />
        {#if $authStore.isAuth === false}
          <NavItem url="/signin" name="Sign in" />
        {/if}
        {#if $authStore.isAuth}
          <li class="nav-item">
            <button class="nav-link" onclick={logout}
              >Logout</button
            >
          </li>
        {/if}
      </ul>
    </header>
  </div>
</header>
