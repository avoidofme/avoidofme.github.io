<script lang="ts">
	import './layout.css';
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';
  import Header from '#lib/components/header.svelte';

  import gsap from "gsap";
  import Lenis from "lenis";
  import { ScrollTrigger } from 'gsap/ScrollTrigger';
  import Footer from '#lib/components/footer.svelte';
  import { ScrollToPlugin } from 'gsap/ScrollToPlugin';

  gsap.registerPlugin(ScrollTrigger, ScrollToPlugin)

  let lenis: Lenis;

  $effect(() => {
    lenis = new Lenis({
      autoRaf: false,
      duration: 1.2,
      smoothWheel: true
    })

    lenis.on('scroll', ScrollTrigger.update)

    const updateLenis = (time: number)=> {
      lenis.raf(time * 1000)
    }

    gsap.ticker.add(updateLenis)
    gsap.ticker.lagSmoothing(0)

    return () => {
      lenis.off('scroll', ScrollTrigger.update)
      gsap.ticker.remove(updateLenis)
    }
  })

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<Header />
{@render children()}
<Footer />
