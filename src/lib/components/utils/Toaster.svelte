<!-- Analogy: Think of it like a coffee machine:

<script>: Each person gets their own coffee machine (wasteful, disconnected)
<script module>: Everyone shares one coffee machine in the break room (efficient, centralized) -->

<script module>
  const toaster = new Toaster();
  export const addToast = toaster.addToast;
</script>

<script>
  //@ts-nocheck
  import { Toaster } from 'melt/builders';
  import { fade } from 'svelte/transition';
</script>

<div>
  {#each toaster.toasts as toast (toast.id)}
    <div
      transition:fade
      class="toast custom_toast show"
      style="position: absolute; bottom:20px;right:20px"
      class:success={toast.data.title === 'success'}
      class:error={toast.data.title === 'error'}
    >
      <div class="toast-body">
        {toast.data.description}
      </div>
    </div>
  {/each}
</div>

<style>
  .custom_toast {
    font-weight: bold;
    color: white;
  }

  .success {
    background-color: green;
  }
  .error {
    background-color: red;
  }
</style>
