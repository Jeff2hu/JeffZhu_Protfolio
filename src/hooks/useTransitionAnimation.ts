import gsap from "gsap";
import { useRouter } from "next/navigation";
import { useState } from "react";

export const useTransitionAnimation = (
  drawerRef: React.RefObject<HTMLDivElement | null>,
  mountRef: React.RefObject<HTMLDivElement | null>
) => {
  const router = useRouter();
  const [isOpened, setIsOpened] = useState(false);
  const [animationDone, setAnimationDone] = useState(false);

  const handleDrawerOpen = () => {
    if (isOpened) return;
    setIsOpened(true);

    // 延遲一點時間讓櫃門打開的動畫播放
    setTimeout(() => {
      const tl = gsap.timeline();

      if (drawerRef.current) {
        // 放大並淡出，模擬穿梭進去
        tl.to(drawerRef.current, {
          scale: 20,
          opacity: 0.5,
          duration: 1.5,
          ease: "power2.in",
        });
      }

      if (mountRef.current) {
        tl.to(
          mountRef.current,
          {
            opacity: 0.5,
            duration: 0.5,
            onComplete: () => {
              setAnimationDone(true);
              setTimeout(() => {
                router.push("/portfolio");
              }, 500);
            },
          },
          "-=0.5"
        );
      }
    }, 800); // 等待開門動畫約 0.8s
  };

  return {
    animationDone,
    handleDrawerOpen,
  };
};
