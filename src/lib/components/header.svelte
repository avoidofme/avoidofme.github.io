<script>
    import Button from "./ui/button/button.svelte";

</script>
<header class="h-12 bg-card text-card-foreground border-b p-4 flex items-center justify-between">
  <Button class="h-8 w-6 bg-accent mask-[url('/logo.svg')] mask-contain mask-no-repeat mask-center" href="/"></Button>
  <div class="flex gap-2">
    <Button variant="ghost" href="/blog">Blog</Button>
    <Button variant="ghost" href="/gallery">Gallery</Button>
  </div>
</header>
