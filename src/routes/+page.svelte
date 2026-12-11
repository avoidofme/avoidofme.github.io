<script lang="ts">
  import { heroAnimation } from "#lib/animations/hero.ts";
  import Button from "#lib/components/ui/button/button.svelte";
  import { handleHashLink } from "#lib/handle-hash-link.ts";
    import gsap from "gsap";
  import BookOpenIcon from "phosphor-svelte/lib/BookOpenIcon";
  import UserIcon from "phosphor-svelte/lib/UserIcon";
  import ArrowFatLinesDownIcon from "phosphor-svelte/lib/ArrowFatLinesDownIcon"

  // animation for more
  $effect(() => {
    const ctx = gsap.context(() => {
      gsap.to(".arrow", {
        y: -20,
        duration: 0.6,
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut"
      });

      const tl = gsap.timeline({
        defaults: {
          ease: "none"
        },
        scrollTrigger: {
          trigger: "#more",
          start: "top top",
          end: "+=2500",
          pin: true,
          scrub: true,
        }
      })

      tl.add("enter")

      .from("#who", {
          y: "-50svh", opacity: 0, yPercent: -20
        }, "enter")
      .from("#am", {
          y: "-50svh", opacity: 0, yPercent: -10
        }, "enter")
      .from("#i", {
          y: "50svh", opacity: 0,
        }, "enter")
        .to(".content", {
          opacity: 1
        }, "enter+=0.3")

      .add("exit")

      .to("#who", {
          y: "100svh", opacity: 0, yPercent: -10
        }, "exit+=0.5")
      .to("#am", {
          y: "100svh", opacity: 0, yPercent: -20

        }, "exit+=0.5")

      .to("#i", {
          rotate: 90,
          scale: 120,
        }, "<")
    }, "#home")

    return () => {
      ctx.revert()
    }
  })
</script>

<div id="home" class="max-w-screen w-360 mx-auto overflow-x-hidden">
  <!-- Hero -->
  <div use:heroAnimation class="min-h-[calc(100svh-3rem)] flex flex-col items-center justify-center">
    <div class="absolute bg-winter-blue rounded-lg rotate-45 top-1/2 left-1/2 -translate-1/2 size-128"></div>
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
    <p class="arrow absolute bottom-5 flex items-center gap-2">
      scroll <ArrowFatLinesDownIcon weight="bold" />
    </p>
  </div>

  <!-- More -->
  <!--div id="more">
    <div class="min-h-svh bg-card relative overflow-hidden"-->
      <!-- Who Am I Animation -->
      <!--div id="who" class="absolute grid inset-0 place-items-center">
        <p class="text-3xl text-background relative -left-12 -top-8">Who</p>
      </div>
      <div id="am" class="absolute grid inset-0 place-items-center">
        <p class="text-5xl text-background font-bold relative left-12 -top-4">Am</p>
      </div>
      <div id="i" class="absolute grid inset-0 place-items-center">
        <p class="text-7xl text-background font-bold">I</p>
      </div-->
      <!-- More Content -->
      <!--div class="min-h-svh relative content opacity-0">
        <div class="w-full p-4">
          <p class="text-card">lorem ipsum idk what to fill.</p>
        </div>
      </div>
    </div>
  </div-->

  <!-- End -->
  <div class="min-h-[calc(100svh-6rem)] flex flex-col p-4 space-y-2 text-center">
    <h2 class="text-2xl font-bold tracking-tight">Contact me</h2>
    <p>I am lorem ipsum dolor sit amet.</p>
  </div>
</div>
