<script lang="ts">
    import { handleHashLink } from "#lib/handle-hash-link.ts";
  import Button from "./ui/button/button.svelte";

</script>

<footer class="h-24 border-t text-xs text-muted-foreground px-4 py-2 flex items-center justify-between">
  <div class="flex-1">
    <h3 class="text-base text-accent font-bold">avoidofme</h3>
    <p>@ 1337. lorem ipsum dolor sit amet.</p>
    <p>lorem lorem ipsum ipsum dolor dolor sit sit amet amet..</p>
  </div>
  <div class="flex gap-4">
    <Button class="contents" variant="ghost">
      <a href="/">discord</a>
    </Button>
    <Button class="contents" variant="ghost">
      <a href="/">email</a>
    </Button>
  </div>
  <div class="flex-1 self-end flex justify-end">
    <Button variant="outline" onclick={(e) => handleHashLink(e, "0", {duration: 5, offsetY: 0})}>
      go up
    </Button>
  </div>

</footer>
