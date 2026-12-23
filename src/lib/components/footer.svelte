<script>
	import { handleHashLink } from '#lib/handle-hash-link.ts';
	import Button from './ui/button/button.svelte';
</script>

<footer
	class="flex h-24 items-center justify-between gap-4 border-t bg-card p-4 text-card-foreground"
>
	<!-- left side -->
	<div class="flex-1 self-start">
		<p class="font-bold tracking-tight text-accent">avoidofme</p>
		<p class="text-sm">
			Be your<span class="text-accent">self</span> as <span class="text-accent">ish</span>
		</p>
	</div>
	<!-- center -->
	<div class="flex text-sm text-muted-foreground">
		<Button
			class="text-muted-foreground"
			variant="link"
			href="https://discord.com/users/770495490860908596"
		>
			Discord
		</Button>
		<Button class="text-muted-foreground" variant="link" href="mailto:avom.valtz@gmail.com">
			Email
		</Button>
	</div>
	<!-- right side -->
	<div class="flex h-full items-end justify-end sm:flex-1">
		<Button variant="link" onclick={(e) => handleHashLink(e, '0', { duration: 0, offsetY: 0 })}>
			Go to top
		</Button>
	</div>
</footer>
