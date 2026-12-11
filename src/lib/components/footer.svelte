<script lang="ts">
    import { handleHashLink } from "#lib/handle-hash-link.ts";
  import Button from "./ui/button/button.svelte";

</script>

<footer class="h-24 bg-card text-xs text-card-foreground px-4 py-2 flex items-center justify-between">
  <div class="flex-1">
    <h3 class="text-base text-accent font-bold">avoidofme</h3>
    <p>this is footer.</p>
    <p>who knows, god knows.</p>
  </div>
  <div class="flex gap-4 text-muted-foreground">
    <Button class="contents" variant="ghost">
      <a href="https://discord.com/users/770495490860908596">discord</a>
    </Button>
    <Button class="contents" variant="ghost">
      <a href="mailto:avom.valtz@gmail.com">email</a>
    </Button>
  </div>
  <div class="flex-1 self-end flex justify-end">
    <Button variant="outline" onclick={(e) => handleHashLink(e, "0", {duration: 5, offsetY: 0})}>
      go up
    </Button>
  </div>

</footer>
