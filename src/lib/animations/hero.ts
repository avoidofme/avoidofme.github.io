import gsap from "gsap";

export const heroAnimation = (node: HTMLElement) => {
  const ctx = gsap.context(() => {
    gsap.fromTo(
      ".hero-appear",
      {
        opacity: 0,
        filter: "blur(4px)",
        y: 60,
      },
      {
        opacity: 1,
        filter: "blur(0px)",
        y: 0,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.4,
      },
    );
  }, node);

  return {
    destroy() {
      ctx.revert();
    },
  };
};
