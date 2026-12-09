<script lang="ts">
    import { handleHashLink } from "#lib/handle-hash-link.ts";
  import Button from "./ui/button/button.svelte";

</script>

<footer class="h-24 border-t text-xs p-4 flex items-start justify-between">
  <div class="flex h-full flex-col items-start justify-between">
    <div>
      <h3 class="text-base font-bold">avoidfome</h3>
      <p>hahah.</p>
    </div>
    <div class="flex gap-2">
      <Button class="contents text-secondary" variant="link">
        <a href="/">discord</a>
      </Button>
      <Button class="contents text-secondary" variant="link">
        <a href="/">email</a>
      </Button>
    </div>
  </div>
  <Button class="self-end" variant="link" onclick={(e) => handleHashLink(e, "0", 0)}>
    go up
  </Button>

</footer>
