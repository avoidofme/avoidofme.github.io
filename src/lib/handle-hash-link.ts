import gsap from "gsap";

export const handleHashLink = (
  e: MouseEvent,
  to: string,
  { duration = 1, offsetY = 80 }: { duration?: number; offsetY?: number } = {},
) => {
  e.preventDefault();

  gsap.context(() => {
    gsap.to(window, {
      scrollTo: {
        y: to,
        offsetY: offsetY,
      },
      duration: duration,
      ease: "power2.inOut",
    });
  });
};
