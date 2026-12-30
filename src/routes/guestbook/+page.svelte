<script lang="ts">
	import Container from '#lib/components/container.svelte';
	import { Button } from '#lib/components/ui/button/index.ts';
	import * as Card from '#lib/components/ui/card/index.ts';
	import * as Field from '#lib/components/ui/field/index.ts';
	import { Input } from '#lib/components/ui/input/index.ts';
	let { data } = $props();

	let entryName = $state('');
	let entryMessage = $state('');
	let status = $state('');

	const handleSubmit = async (e: SubmitEvent) => {
		e.preventDefault();
		console.log('hello world');

		const res = await fetch('https://personal-site-backend.avoidofme.workers.dev/guestbook', {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({ name: entryName, message: entryMessage })
		});

		if (res.ok) {
			status = 'entry created';
		} else {
			status = 'something went wrong';
		}

		entryName = '';
		entryMessage = '';
	};
</script>

<Container className="flex-1 p-4 space-y-4">
	<header>
		<h1 class="text-4xl font-bold tracking-tight">Guestbook</h1>
		<p>Drop a hi!</p>
		<p class="text-muted-foreground">
			btw I'm manually approving these entries so don't even try to put anything funny. and of
			course don't spam because your entry have not showed up yet!
		</p>
	</header>
	<main>
		<Card.Root>
			<Card.Header>
				<form onsubmit={handleSubmit}>
					<Field.Group>
						<Field.Field>
							<Field.Label for="entry-name">Name on entry</Field.Label>
							<Input id="entry-name" bind:value={entryName} placeholder="Your name here" required />
						</Field.Field>
						<Field.Field>
							<Field.Label for="entry-message">Your message</Field.Label>
							<Input
								id="entry-message"
								bind:value={entryMessage}
								placeholder="Never give up dude!"
								required
							/>
						</Field.Field>
						<Field.Field orientation="horizontal">
							<Button type="submit">Submit</Button>
							<Button variant="outline" type="button">Cancel</Button>
						</Field.Field>
					</Field.Group>
					<p class="mt-2">{status}</p>
				</form>
			</Card.Header>
		</Card.Root>
		{#if data.entries.length === 0}
			<p>no entry</p>
		{:else}
			{#each data.entries as entry}
				<Card.Root>
					<Card.Header>
						<Card.Title class="text-accent">{entry.name}</Card.Title>
						<Card.Description>{new Date(entry.created_at).toLocaleString()}</Card.Description>
					</Card.Header>
					<Card.Content>
						{entry.message}
					</Card.Content>
				</Card.Root>
			{/each}
		{/if}
	</main>
</Container>
