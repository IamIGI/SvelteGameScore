<script>
  import ProfileForm from '$lib/components/Forms/ProfileForm.svelte';

  let { data, form } = $props();

  $inspect('Profile page: ', data);
</script>

<div>
  <h3>Profile</h3>
  <div>
    <ProfileForm form={{ ...data.user, ...form }} />
  </div>
</div>
