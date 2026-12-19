<script>
    import { handleHashLink } from "#lib/handle-hash-link.ts";
    import Button from "./ui/button/button.svelte";

</script>
<footer class="h-24 p-4 bg-card text-card-foreground border-t flex gap-4 items-center justify-between">
  <!-- left side -->
  <div class="self-start flex-1">
    <p class="font-bold text-accent tracking-tight">avoidofme</p>
    <p class="text-sm">Be your<span class="text-accent">self</span> as is<span class="text-accent">!</span></p>
  </div>
  <!-- center -->
  <div class="text-sm text-muted-foreground flex">
    <Button class="text-muted-foreground" variant="link" href="https://discord.com/users/770495490860908596">Discord</Button>
    <Button class="text-muted-foreground" variant="link" href="mailto:avom.valtz@gmail.com">Email</Button>
  </div>
  <!-- right side -->
  <div class="sm:flex-1 flex h-full items-end justify-end">
    <Button variant="link" onclick={e => handleHashLink(e, "0", {duration: 0, offsetY: 0})}>Go to top</Button>
  </div>
</footer>
