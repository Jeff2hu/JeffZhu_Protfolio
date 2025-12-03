"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, useState } from "react";
import ProtfolioAvatar from "./ProtfolioAvatar/ProtfolioAvatar";

gsap.registerPlugin(ScrollTrigger);

const sections = [
  {
    id: 1,
    title: "第一個區塊",
    subtitle: "滾動看我縮小",
    gradient: "from-gray-600 via-gray-500 to-white-400",
  },
  {
    id: 2,
    title: "第二個區塊",
    subtitle: "我會堆疊在第一個上面",
    gradient: "from-blue-900 via-sky-900 to-gray-800",
  },
  {
    id: 3,
    title: "第三個區塊",
    subtitle: "繼續向下滾動",
    gradient: "from-green-600 via-emerald-500 to-lime-400",
  },
  {
    id: 4,
    title: "第四個區塊",
    subtitle: "最後一個啦！",
    gradient: "from-red-600 via-rose-500 to-pink-400",
  },
];

const Portfolio = () => {
  const sectionRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // 頁面載入時觸發淡入動畫
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    // 使用新的 gsap.matchMedia API
    const mm = gsap.matchMedia();

    // 為每個區塊創建動畫
    sectionRefs.current.forEach((section, index) => {
      if (!section) return;

      const cardSize = 150;
      const padding = 15;
      const paddingY = -25;
      const stackOffset = index * 10;

      const finalScale = cardSize / window.innerWidth;
      const finalX =
        -(window.innerWidth / 2) + cardSize / 2 + padding + stackOffset;
      const finalY =
        -(window.innerHeight / 2) + cardSize / 2 + paddingY + stackOffset;

      // 新的 API 寫法
      mm.add("(min-width: 0px)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            endTrigger: document.body,
            end: "bottom bottom",
            scrub: 1,
            pin: true,
            pinSpacing: false,
            markers: false,
            invalidateOnRefresh: true,
          },
        });

        tl.to(
          section,
          {
            scale: finalScale,
            x: finalX,
            y: finalY,
            borderRadius: "20px",
            ease: "power2.out",
            duration: 0.3,
          },
          0
        );

        tl.to(section, { duration: 0.7 }, 0.3);

        // 返回清理函數（matchMedia 會自動處理）
        return () => {
          tl.kill();
        };
      });
    });

    // 清理函數
    return () => {
      mm.revert(); // 新 API 的清理方式
    };
  }, []);

  return (
    <main
      className="transition-opacity duration-1000 ease-in-out"
      style={{ opacity: isVisible ? 1 : 0 }}
    >
      <div className="flex justify-center items-center h-screen w-full bg-linear-to-br from-gray-600 via-gray-500 to-white-400">
        <ProtfolioAvatar />
      </div>
      <div className="relative bg-gray-950">
        {sections.map((section, index) => (
          <div
            key={section.id}
            ref={(el) => {
              sectionRefs.current[index] = el;
            }}
            className={`relative w-screen h-screen flex items-center justify-center bg-linear-to-br ${section.gradient}`}
            style={{
              zIndex: sections.length - index, // 確保後面的區塊在上層
            }}
          >
            <div className="text-center text-white">
              <h1 className="text-6xl font-bold mb-4">{section.title}</h1>
              <p className="text-2xl">{section.subtitle}</p>
              <p className="text-lg mt-4 opacity-70">
                區塊 {section.id} / {sections.length}
              </p>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
};

export default Portfolio;
