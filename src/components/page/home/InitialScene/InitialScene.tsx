"use client";

import { useThreeBackground } from "@/hooks/useThreeBackground";
import { useTransitionAnimation } from "@/hooks/useTransitionAnimation";
import { useEffect, useRef, useState } from "react";
import DrawerInstance from "../DrawerInstance/DrawerInstance";
import LoadingScreen from "../LoadingScreen/LoadingScreen";

const InitialScene = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const [showLoading, setShowLoading] = useState(true);

  const { isLoading } = useThreeBackground(mountRef);
  const { animationDone, handleDrawerOpen } = useTransitionAnimation(
    drawerRef,
    mountRef
  );

  useEffect(() => {
    if (!isLoading) {
      // 延遲一點時間再開始淡出 loading screen，讓過渡更平滑
      const timer = setTimeout(() => {
        setShowLoading(false);
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [isLoading]);

  return (
    <div
      className="absolute top-0 left-0 w-full h-full z-50 bg-black overflow-hidden"
      style={{ opacity: animationDone ? 0 : 1, transition: "opacity 0.5s" }}
    >
      <div
        className="absolute top-0 left-0 w-full h-full transition-opacity duration-700"
        style={{
          opacity: showLoading ? 1 : 0,
          pointerEvents: showLoading ? "auto" : "none",
        }}
      >
        <LoadingScreen />
      </div>

      <div
        ref={mountRef}
        className="absolute top-0 left-0 w-full h-full z-0 transition-opacity duration-1000"
        style={{ opacity: isLoading ? 0 : 1 }}
      />

      <div
        ref={drawerRef}
        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-auto transition-opacity duration-1000"
        style={{ opacity: isLoading ? 0 : 1 }}
      >
        <DrawerInstance
          onOpen={handleDrawerOpen}
          className="min-h-0 bg-transparent w-auto"
        />
      </div>
    </div>
  );
};

export default InitialScene;
