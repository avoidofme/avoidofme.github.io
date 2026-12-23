<script lang="ts">
	import type { Snippet } from 'svelte';
	let { children, className = '' }: { children: Snippet; className?: string } = $props();
</script>

<main class={`mx-auto w-360 max-w-screen ${className}`}>
	{@render children()}
</main>
