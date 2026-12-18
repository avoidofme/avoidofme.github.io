<script>
	import Container from '#lib/components/container.svelte';
  import Button from '#lib/components/ui/button/button.svelte';
  import HouseIcon from "@lucide/svelte/icons/house";
  import { page } from '$app/state';
</script>

<Container className="flex-1 flex flex-col items-center justify-center gap-4">
	<h1 class="text-8xl font-bold tracking-tight leading-12">{page.status}</h1>
	<p class="text-2xl font-bold tracking-tight">{page.error?.message || 'Something went wrong'}</p>

	{#if page.status === 404}
		<p>It seems you are lost.</p>
	{/if}

	<Button href="/">Go back home <HouseIcon size={16} stroke-width={2.5} /> </Button>
</Container>
