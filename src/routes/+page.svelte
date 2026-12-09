<script lang="ts">
  import { heroAnimation } from "#lib/animations/hero.ts";
  import Button from "#lib/components/ui/button/button.svelte";
    import { handleHashLink } from "#lib/handle-hash-link.ts";
</script>

<div class="max-w-360 mx-auto">
  <!-- Hero -->
  <div use:heroAnimation class="min-h-[calc(100svh-3rem)] flex flex-col items-center justify-center border">
    <div class="p-4 relative -top-12 space-y-2 text-center">
      <h1 class="hero-appear opacity-0 text-5xl font-bold tracking-tight">Deni Susanto</h1>
      <p class="hero-appear opacity-0">simply a living human being.</p>
      <div class="hero-appear opacity-0 flex w-full gap-4">
        <Button class="flex-1">Blog</Button>
        <Button class="flex-1" variant="ghost">
          <a href="#more" onclick={(e) => handleHashLink(e, "#more")}>About</a>
        </Button>
      </div>
    </div>
  </div>

  <!-- More -->
  <div id="more" class="min-h-[calc(100svh-6rem)] flex flex-col p-4 space-y-2">
    <h2 class="text-2xl font-bold tracking-tight">About me</h2>
    <p>I am lorem ipsum dolor sit amet.</p>
  </div>
</div>
