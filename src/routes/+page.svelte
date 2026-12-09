<script lang="ts">
  import { heroAnimation } from "#lib/animations/hero.ts";
  import Button from "#lib/components/ui/button/button.svelte";
  import { handleHashLink } from "#lib/handle-hash-link.ts";
  import BookOpenIcon from "phosphor-svelte/lib/BookOpenIcon";
  import UserIcon from "phosphor-svelte/lib/UserIcon";
</script>

<div class="max-w-screen w-360 mx-auto overflow-x-hidden">
  <!-- Hero -->
  <div use:heroAnimation class="min-h-[calc(100svh-3rem)] flex flex-col items-center justify-center">
    <div class="absolute bg-winter-blue rounded-lg rotate-45 top-1/2 left-1/2 -translate-1/2 size-128"></div>
    <div class="absolute bg-winter-blue rounded-lg rotate-45 bottom-0 left-0 -translate-x-1/2 translate-y-1/2 size-128"></div>
    <div class="p-4 relative -top-12 space-y-2 text-center">
      <h1 class="hero-appear opacity-0 text-[114px] leading-16 -rotate-5 font-sedgwick-ave-display tracking-tight">Deni Susanto</h1>
      <p class="hero-appear opacity-0 w-fit ml-auto bg-card text-accent px-2 py-1">lorem ipsum here.</p>
      <div class="hero-appear opacity-0 flex w-full gap-4">
        <Button class="flex-1 h-12" variant="outline">
          Blog <BookOpenIcon weight="bold" />
        </Button>
        <Button class="flex-1 h-12" variant="ghost" onclick={(e) => handleHashLink(e, "#more")}>
          About <UserIcon weight="bold" />
        </Button>
      </div>
    </div>
  </div>

  <!-- End -->
  <div id="more" class="min-h-[calc(100svh-6rem)] flex flex-col p-4 space-y-2 text-center">
    <h2 class="text-2xl font-bold tracking-tight">Contact me</h2>
    <p>I am lorem ipsum dolor sit amet.</p>
  </div>
</div>
