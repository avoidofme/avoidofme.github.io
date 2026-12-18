<script lang="ts">
import type { Snippet } from "svelte";
let { children, className = "" }: { children: Snippet; className?: string } = $props(); 
</script>

<main class={`max-w-screen w-360 mx-auto ${className}`}>
  {@render children()}
</main>
