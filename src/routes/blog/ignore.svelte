<script lang="ts">
  import gsap from 'gsap';
  import { ScrollTrigger } from 'gsap/ScrollTrigger';

  gsap.registerPlugin(ScrollTrigger);

  let pageScope: HTMLElement;

  $effect(() => {
    const ctx = gsap.context(() => {
      // 1. Attach ScrollTrigger to a Timeline
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: '.pinned-section',
          start: 'top top',     // Locks when section hits top of screen
          end: '+=2500',        // Stays pinned for 2500px of scrolling
          pin: true,            // Freezes the section in place
          scrub: 1,             // Ties animation progress to scroll position
          markers: true      // Uncomment to see start/end debug lines!
        }
      });

      // 2. The "Relay Race" (each step runs sequentially as you scroll)
      // Step 1: First card enters
      tl.from('.step-1', { y: 100, opacity: 0 })
        // Step 2: First card fades out, second card enters
        .to('.step-1', { y: -100, opacity: 0 })
        .from('.step-2', { y: 100, opacity: 0 }, '<') // '<' = at the same time
        // Step 3: Second card fades out, third card enters
        .to('.step-2', { y: -100, opacity: 0 })
        .from('.step-3', { y: 100, opacity: 0 }, '<');

      // 3. Simple Parallax on a separate element (no pin needed)
      gsap.to('.parallax-bg', {
        yPercent: -30, // Moves upward faster/slower than normal scroll
        ease: 'none',  // Always use 'none' for scrubbed parallax!
        scrollTrigger: {
          trigger: '.parallax-wrapper',
          start: 'top bottom', // Starts as soon as section enters bottom of screen
          end: 'bottom top',   // Ends when section leaves top of screen
          scrub: true
        }
      });
    }, pageScope);

    return () => ctx.revert();
  });
</script>

<div bind:this={pageScope}>
  <!-- Normal section before -->
  <section style="height: 100vh;">Scroll down to start...</section>

  <!-- Pinned Relay Race Section (must fill the screen: 100vh) -->
  <section class="pinned-section" style="height: 100vh; position: relative; overflow: hidden; background-color: #faafaf;">
    <div class="step-1" style="position: absolute; inset: 0; display: grid; place-items: center;">
      <h2>Step 1: First Runner</h2>
    </div>
    <div class="step-2" style="position: absolute; inset: 0; display: grid; place-items: center;">
      <h2>Step 2: Second Runner</h2>
    </div>
    <div class="step-3" style="position: absolute; inset: 0; display: grid; place-items: center;">
      <h2>Step 3: Finish Line</h2>
    </div>
  </section>

  <!-- Simple Parallax Section -->
  <section class="parallax-wrapper" style="height: 100vh; position: relative; overflow: hidden;">
    <div class="parallax-bg bg-[url(https://dl.backgroundsarchive.net/pub/49/49519kghyvwhuy1.jpg)">
      <h2 style="position: relative; z-index: 1;">Parallax Foreground</h2>
    </div>
  </section>
</div>

