<script>
    import { handleHashLink } from "#lib/handle-hash-link.ts";
    import Button from "./ui/button/button.svelte";

</script>
<footer class="h-24 p-4 bg-card text-card-foreground border-t flex items-center justify-between">
  <!-- left side -->
  <div class="self-start flex-1">
    <p class="font-bold text-accent tracking-tight">avoidofme</p>
    <p class="text-sm">be yourself as is!</p>
  </div>
  <!-- center -->
  <div class="text-sm text-muted-foreground flex gap-4">
    <Button class="text-muted-foreground" variant="link" href="https://discord.com/users/770495490860908596">discord</Button>
    <Button class="text-muted-foreground" variant="link" href="mailto:avom.valtz@gmail.com">email</Button>
  </div>
  <!-- right side -->
  <div class="flex-1 flex justify-end">
    <Button variant="link" onclick={e => handleHashLink(e, "0", {duration: 0, offsetY: 0})}>go to top</Button>
  </div>
</footer>
