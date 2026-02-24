<script>
  import ArticleForm from '$lib/components/Forms/ArticleForm.svelte';

  let { data, form } = $props();
</script>

<div>
  <h3>Edit articles</h3>
  <hr />
  <div>
    <ArticleForm form={{ ...data.article, ...form }} />
  </div>
</div>
