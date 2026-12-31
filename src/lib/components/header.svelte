<script>
	import favicon from '#lib/assets/favicon.svg';
	import Button from './ui/button/button.svelte';
	import BookOpenIcon from '@lucide/svelte/icons/book-open';
	import CameraIcon from '@lucide/svelte/icons/camera';
	import BookUserIcon from '@lucide/svelte/icons/book-user';

	const navItems = [
		{
			name: 'Blog',
			url: '/blog',
			icon: BookOpenIcon
		},
		{
			name: 'Gallery',
			url: '/gallery',
			icon: CameraIcon
		},
		{
			name: 'Guestbook',
			url: '/guestbook',
			icon: BookUserIcon
		}
	];
</script>

<header class="flex h-12 items-center justify-between border-b bg-card p-4 text-card-foreground">
	<Button
		style="mask-image: url({favicon})"
		class="h-8 w-6 bg-accent mask-contain mask-center mask-no-repeat"
		href="/"
		target="_self"
	></Button>
	<div class="flex">
		{#each navItems as item}
			<Button variant="ghost" href={item.url} target="_self">{item.name} <item.icon /></Button>
		{/each}
	</div>
</header>
