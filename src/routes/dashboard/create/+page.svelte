<script>
  import ArticleForm from '$lib/components/Forms/ArticleForm.svelte';
  let { form } = $props();
</script>

<div>
  <h3>Create article</h3>
  <hr />
  <div>
    <ArticleForm {form} />
  </div>
</div>
