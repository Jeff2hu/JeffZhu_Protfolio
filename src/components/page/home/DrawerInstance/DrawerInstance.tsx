"use client";

import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

type DrawerInstanceProps = {
  onOpen?: () => void;
  className?: string;
};

const DrawerInstance = ({ onOpen, className = "" }: DrawerInstanceProps) => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsOpen(true);
      if (onOpen) {
        onOpen();
      }
    }, 1500);

    return () => clearTimeout(timer);
  }, [onOpen]);

  return (
    <div className={`container ${className}`}>
      <div className="scene">
        <div className="locker">
          <input
            type="checkbox"
            className="doorToggle"
            hidden
            checked={isOpen}
            onChange={() => {}}
          />

          <label className={cn("lockdoor", isOpen && "doorOpen")}>
            <div className="handle"></div>
          </label>

          <div className={`side top`}></div>
          <div className={`side bottom`}></div>
          <div className={`side left`}></div>
          <div className={`side right`}></div>
        </div>
      </div>
    </div>
  );
};

export default DrawerInstance;
