<script lang="ts">
  import Container from "#lib/components/container.svelte";
  import Button from "#lib/components/ui/button/button.svelte";
  import * as Card from "#lib/components/ui/card/index.ts";
  import { handleHashLink } from "#lib/handle-hash-link.ts";
  import BookOpenIcon from "@lucide/svelte/icons/book-open"
  import UserIcon from "@lucide/svelte/icons/user"
  import SquareArrowUpRightExitIcon from "@lucide/svelte/icons/square-arrow-up-right-exit"
  import EyeIcon from "@lucide/svelte/icons/eye"

  type ProjectsType = {
    title: string,
    desc: string,
    source: string | undefined,
    preview?: string | undefined
  }

  type LinksType = {
    title: string,
    url: string
  }

  const projects: ProjectsType[] = [
      {
        title: "Project 1",
        desc: "lorem ipsum here",
        source: "sauce",
        preview: "maybe"
      },
      {
        title: "Project 2",
        desc: "lorem ipsum dolor sit amet",
        source: "sauce",
      },
      {
        title: "Project 3",
        desc: "lore mip sumd olor",
        source: "sauce",
        preview: "maybe"
      },
      {
        title: "Project 4",
        desc: "hahah",
        source: "sauce",
      }
    ]

  const links: LinksType[] = [
    {
      title: "my github",
      url: "https://github.com/avoidofme"
    },
    {
      title: "more links on gravatar",
      url: "https://gravatar.com/avoidofme"
    }
  ]
</script>

<Container className="flex-1">
  <!-- Hero -->
  <div class="min-h-[calc(100svh-3rem)] flex flex-col items-center justify-center">
    <div class="flex flex-col">
      <h1 class="font-sedgwick-ave-display text-[144px] -rotate-6 tracking-tight leading-24">Deni Susanto</h1>
      <p class="bg-card p-2 font-bold text-card-foreground tracking-tight self-end">Larp it till you make it <span class="text-accent">!</span></p>
      <div class="mt-12 flex gap-4 font-bold items-center justify-between">
        <!--button class="flex-1 flex items-center justify-center gap-2 bg-accent text-accent-foreground p-2">Blog <BookOpenIcon size={16} stroke-width={3} /> </button-->
        <Button class="flex-1 h-12">Blog <BookOpenIcon size={16} stroke-width={2.5} /> </Button>
        <Button class="flex-1 h-12" variant="outline" onclick={e => handleHashLink(e, "#about")}>About <UserIcon size={16} stroke-widt={2.5} /> </Button>
      </div>
    </div>
  </div>
  <!-- About -->
  <div id="about" class="p-4 pb-36 space-y-4">
    <h2 class="text-4xl font-bold tracking-tight border-b pb-2 mb-4">About <span class="text-accent">Me</span></h2>
    <p class=""><span class="float-left text-5xl mr-2">I</span>am <strong>Deni Susanto</strong><br />do design, develop and operate.</p>
    <p class="text-xs text-muted-foreground">fun fact, i hate typescript.</p>
  </div>
  <!-- Skills -->
  <div class="p-4 pb-36 space-y-4">
    <h2 class="text-4xl font-bold tracking-tight border-b pb-2 mb-4">S<span class="text-accent">kill</span>s</h2>
    <p>I use JavaScript/TypeScript, Python, Bash, Linux, Git, Svelte, Next (React), Postgres, Neon, Linux, Penpot, Photopea, Inkscape, Krita.</p>
  </div>
  <!-- Projects -->
  <div class="p-4 pb-36 space-y-4">
    <h2 class="text-4xl font-bold tracking-tight border-b pb-2 mb-4">Projec<span class="text-accent">ts</span></h2>
    <div class="columns-1 md:columns-2 lg:columns-3 space-y-4">
      {#each projects as project}
      <Card.Root class="w-md">
        <img src="https://placehold.co/600x400" alt="placeholder">
        <Card.Header>
          <Card.Title>
            {project.title}
          </Card.Title>
          <Card.Description>
              {project.desc}
          </Card.Description>
        </Card.Header>
        <Card.Footer class="flex flex-col gap-2 font-bold">
            <Button class="w-full">View source <SquareArrowUpRightExitIcon size={16} stroke-width={2.5} /> </Button>
            {#if project.preview}
              <Button class="w-full" variant="outline">Preview <EyeIcon size={16} stroke-width={2.5} /> </Button>
            {/if}
        </Card.Footer>
      </Card.Root>
      {/each}
    </div>
  </div>
  <!-- Socials -->
  <div class="p-4">
    <h2 class="text-4xl font-bold tracking-tight border-b pb-2 mb-4">Links</h2>
    {#each links as link, index}
      <p class="text-carp-yellow"><span class="text-sakura-pink">{index + 1}</span>) <span class="text-spring-green">"{link.title}"</span> -><Button variant="link" href={link.url}>{link.url}</Button></p>
    {/each}
  </div>
</Container>
