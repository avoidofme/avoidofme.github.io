<script>
	import favicon from '#lib/assets/favicon.svg';
	import Button from './ui/button/button.svelte';
	import BookOpenIcon from '@lucide/svelte/icons/book-open';
	import CameraIcon from '@lucide/svelte/icons/camera';
</script>

<header class="flex h-12 items-center justify-between border-b bg-card p-4 text-card-foreground">
	<Button
		style="mask-image: url({favicon})"
		class="h-8 w-6 bg-accent mask-contain mask-center mask-no-repeat"
		href="/"
		target="_self"
	></Button>
	<div class="flex">
		<Button variant="ghost" href="/blog" target="_self">
			Blog <BookOpenIcon stroke-width={2.5} />
		</Button>
		<Button variant="ghost" href="/gallery" target="_self">
			Gallery <CameraIcon stroke-width={2.5} />
		</Button>
	</div>
</header>
