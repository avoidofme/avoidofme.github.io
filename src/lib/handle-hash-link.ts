import gsap from "gsap";

export const handleHashLink = (e: MouseEvent, to: string, offsetY = 80) => {
  e.preventDefault();

  gsap.context(() => {
    gsap.to(window, {
      scrollTo: {
        y: to,
        offsetY: offsetY,
      },
      duration: 1,
      ease: "power2.inOut",
    });
  });
};
