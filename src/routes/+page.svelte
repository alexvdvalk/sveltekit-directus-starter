<script lang="ts">
	import { getUsers } from "$lib/remotes/directus.remote";


    const data = $derived(await getUsers());
</script>

{#each data as item}
    <p>{item.first_name}</p>
{/each}