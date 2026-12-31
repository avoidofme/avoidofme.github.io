<script lang="ts">
	import Container from '#lib/components/container.svelte';
	import Button from '#lib/components/ui/button/button.svelte';
	import * as Card from '#lib/components/ui/card/index.ts';
	import { handleHashLink } from '#lib/handle-hash-link.ts';
	import BookOpenIcon from '@lucide/svelte/icons/book-open';
	import UserRoundIcon from '@lucide/svelte/icons/user-round';
	import SquareArrowUpRightExitIcon from '@lucide/svelte/icons/square-arrow-up-right-exit';
	import EyeIcon from '@lucide/svelte/icons/eye';
	import BanIcon from '@lucide/svelte/icons/ban';
	import Badge from '#lib/components/ui/badge/badge.svelte';
	import type { ProjectsType, LinksType } from '#lib/types.ts';

	const projects: ProjectsType[] = [
		{
			title: 'Personal Site',
			role: 'Lead Dev',
			desc: 'Personal site as in where I hold my web porto and blog together.',
			source: 'https://github.com/avoidofme/avoidofme.github.io',
			preview: 'https://avoidofme.github.io'
		},
		{
			title: 'AvtorID',
			role: 'Lead Dev',
			desc: 'A growing community, right now is collecting authors from but not limited to Indonesia.',
			image: 'https://dl.backgroundsarchive.net/pub/33/33356gd0pzp0tcn.jpg',
			source: 'https://github.com/avtorid/avtorid.github.io',
			preview: 'https://avtorid.github.io'
		},
		{
			title: 'Self Development',
			role: 'Subject',
			desc: 'Improving myself in this short time of my life, to be better and better person everyday, forever.',
			preview: '/gallery'
		},
		{
			title: 'corin',
			role: 'Lead Dev',
			desc: 'A simple site with simple game as base, I made this for learning fullstack web development purpose.',
			source: 'https://github.com/avoidofme/corin'
		},
		{
			title: '???',
			role: 'Founder',
			desc: 'Classified information.'
		},
		{
			title: "Avom 'avoidofme' Valtz",
			role: 'Alt',
			desc: 'I am trying to build recognizable online identities, through appearances in social media. Somehow my real name is more easy to remember.',
			preview: 'https://gravatar.com/avoidofme'
		}
	];

	const links: LinksType[] = [
		{
			title: 'my github',
			url: 'https://github.com/avoidofme'
		},
		{
			title: 'more links on gravatar',
			url: 'https://gravatar.com/avoidofme'
		}
	];
</script>

<Container className="flex-1">
	<!-- Hero -->
	<div class="flex min-h-[calc(100svh-3rem)] flex-col items-center justify-center p-4">
		<div class="flex flex-col">
			<h1
				class="-rotate-6 font-sedgwick-ave-display text-[5em] leading-18 tracking-tight sm:text-[6em] md:text-[8em] md:leading-24"
			>
				Deni Susanto
			</h1>
			<p class="self-end bg-card p-2 font-bold tracking-tight text-card-foreground">
				Larp it till you make it <span class="text-accent">!</span>
			</p>
			<div class="mt-12 flex items-center justify-between gap-4">
				<Button class="flex-1" size="lg" href="/blog" target="_self">
					Blog <BookOpenIcon stroke-width={2.5} />
				</Button>
				<Button
					class="flex-1"
					size="lg"
					variant="outline"
					onclick={(e) => handleHashLink(e, '#about')}
				>
					About <UserRoundIcon stroke-widt={2.5} />
				</Button>
			</div>
		</div>
	</div>
	<!-- About -->
	<div id="about" class="space-y-4 p-4 pb-36">
		<h2 class="mb-4 border-b pb-2 text-4xl font-bold tracking-tight">
			About <span class="text-accent">Me</span>
		</h2>
		<p class="">
			<span class="float-left mr-2 text-5xl">I</span>am <strong>Deni Susanto</strong>.<br />do
			design, develop and operate.
		</p>
		<p class="text-xs text-muted-foreground">fun fact, i hate typescript.</p>
	</div>
	<!-- Skills -->
	<div class="space-y-4 p-4 pb-36">
		<h2 class="mb-4 border-b pb-2 text-4xl font-bold tracking-tight">
			S<span class="text-accent">kill</span>s
		</h2>
		<p>
			I use JavaScript/TypeScript, Python, Bash, Linux, Git, Svelte, Next (React), Postgres, Neon,
			Penpot, Photopea, Inkscape, Krita.
		</p>
	</div>
	<!-- Projects -->
	<div class="space-y-4 p-4 pb-36">
		<h2 class="mb-4 border-b pb-2 text-4xl font-bold tracking-tight">
			Projec<span class="text-accent">ts</span>
		</h2>
		<div
			class="mx-auto w-fit columns-1 space-y-4 sm:columns-2 md:columns-2 lg:columns-3 2xl:columns-4"
		>
			{#each projects as project}
				<Card.Root class="w-full pt-0 sm:w-sm lg:w-xs">
					{#if project.image}
						<img class="aspect-video object-cover" src={project.image} alt="placeholder" />
					{:else}
						<div
							class="grid aspect-video w-full place-content-center bg-card-foreground text-2xl font-bold text-card"
						>
							No Image
						</div>
					{/if}
					<Card.Header>
						{#if project.role}
							<Card.Action>
								<Badge>{project.role}</Badge>
							</Card.Action>
						{/if}
						<Card.Title>
							{project.title}
						</Card.Title>
						<Card.Description>
							{project.desc}
						</Card.Description>
					</Card.Header>
					<Card.Footer class="flex flex-col gap-2">
						{#if project.source}
							<Button class="w-full">
								View source <SquareArrowUpRightExitIcon stroke-width={2.5} />
							</Button>
						{:else}
							<Button disabled class="w-full">Closed source <BanIcon stroke-width={2.5} /></Button>
						{/if}
						{#if project.preview}
							<Button class="w-full" href={project.preview} variant="outline">
								Preview <EyeIcon stroke-width={2.5} />
							</Button>
						{/if}
					</Card.Footer>
				</Card.Root>
			{/each}
		</div>
	</div>
	<!-- Links -->
	<div class="p-4 pb-36">
		<h2 class="mb-4 border-b pb-2 text-4xl font-bold tracking-tight">Links</h2>
		<div class="flex flex-col gap-4">
			{#each links as link, index}
				<p class="leading-2 text-carp-yellow">
					<span class="text-sakura-pink">{index + 1}</span>)
					<span class="text-spring-green">"{link.title}"</span><br /><span class="pl-8">
						-><Button variant="link" href={link.url}>{link.url}</Button>
					</span>
				</p>
			{/each}
		</div>
	</div>
</Container>
