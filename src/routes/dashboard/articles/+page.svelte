<script>
  //@ts-nocheck
  import { goto } from '$app/navigation';
  let { data } = $props();
</script>

<div>
  <h1>Articles</h1>
  <table class="table table-dark">
    <thead>
      <tr>
        <th scope="col">#</th>
        <th scope="col">Game</th>
        <th scope="col">Title</th>
        <th scope="col">Edit</th>
      </tr>
    </thead>
    <tbody>
      {#each data.articles as article, index (article.id)}
        <tr>
          <td>{index + 1}</td>
          <td>{article.game}</td>
          <td
            ><a
              href="/article/{article.id}"
              class="link-info">{article.title}</a
            ></td
          >
          <td>
            <button
              class="btn btn-outline-warning btn-sm"
              onclick={() =>
                goto(`/dashboard/edit/${article.id}`)}
            >
              Edit article
            </button>
          </td>
        </tr>
      {/each}
    </tbody>
  </table>
</div>
