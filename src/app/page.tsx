"use client";

import { useEffect, useRef, useState } from "react";
import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import VideoSection from "@/components/sections/VideoSection";
import FeatureShowcase from "@/components/ui/FeatureShowcase";
import Download from "@/components/sections/Download";
import FAQ from "@/components/sections/FAQ";

const slides = [
  { label: "首页" },
  { label: "产品介绍" },
  { label: "一键启动" },
  { label: "下载中心" },
  { label: "外观自由" },
  { label: "智能配置" },
  { label: "账号接入" },
  { label: "下载" },
  { label: "常见问题" },
];

export default function Home() {
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);
  const touchStartY = useRef(0);
  const wheelAccum = useRef(0);
  const wheelLocked = useRef(false);
  const wheelDir = useRef(0);
  const total = slides.length;

  const go = (i: number) => {
    setActive(Math.max(0, Math.min(total - 1, i)));
  };

  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  useEffect(() => {
    const w = window as unknown as { __slideGo?: (i: number) => void };
    w.__slideGo = go;
    return () => {
      w.__slideGo = undefined;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      if (wheelLocked.current) return;

      const dir = e.deltaY > 0 ? 1 : -1;
      if (dir !== wheelDir.current) {
        wheelAccum.current = 0;
        wheelDir.current = dir;
      }

      wheelAccum.current += e.deltaY;
      const threshold = 160;
      const cur = activeRef.current;

      if (wheelAccum.current > threshold && cur < total - 1) {
        wheelAccum.current = 0;
        setActive(cur + 1);
        wheelLocked.current = true;
        setTimeout(() => {
          wheelLocked.current = false;
        }, 750);
      } else if (wheelAccum.current < -threshold && cur > 0) {
        wheelAccum.current = 0;
        setActive(cur - 1);
        wheelLocked.current = true;
        setTimeout(() => {
          wheelLocked.current = false;
        }, 750);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      const cur = activeRef.current;
      if ((e.key === "ArrowDown" || e.key === "PageDown") && cur < total - 1) {
        e.preventDefault();
        setActive(cur + 1);
      } else if ((e.key === "ArrowUp" || e.key === "PageUp") && cur > 0) {
        e.preventDefault();
        setActive(cur - 1);
      }
    };
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [total]);

  return (
    <div className="relative">
      <div className="fixed inset-0 -z-20 dot-grid" />
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="glow absolute -top-40 left-1/2 h-[600px] w-[800px] -translate-x-1/2 rounded-full bg-accent/40" />
        <div className="glow absolute top-[38%] -left-48 h-[420px] w-[420px] rounded-full bg-accent/25" />
        <div className="glow absolute top-[68%] -right-48 h-[420px] w-[420px] rounded-full bg-accent/25" />
      </div>

      <Navbar />

      <div
        className="fixed inset-0 overflow-hidden"
        onTouchStart={(e) => {
          touchStartY.current = e.touches[0].clientY;
        }}
        onTouchEnd={(e) => {
          const delta = touchStartY.current - e.changedTouches[0].clientY;
          const cur = activeRef.current;
          if (delta > 50 && cur < total - 1) setActive(cur + 1);
          else if (delta < -50 && cur > 0) setActive(cur - 1);
        }}
      >
        <div
          className="transition-transform duration-700 ease-out"
          style={{ transform: `translateY(-${active * 100}vh)` }}
        >
          <Hero />
          <VideoSection />
          <FeatureShowcase />
          <Download />
          <FAQ />
        </div>
      </div>

      <div className="fixed right-5 top-1/2 z-50 flex -translate-y-1/2 flex-col items-center gap-2.5">
        {slides.map((s, i) => (
          <button
            key={s.label}
            type="button"
            onClick={() => go(i)}
            title={s.label}
            className={`rounded-full transition-all duration-300 ${
              i === active
                ? "h-6 w-1.5 bg-accent"
                : "h-1.5 w-1.5 bg-line hover:bg-muted"
            }`}
            aria-label={s.label}
          />
        ))}
      </div>
    </div>
  );
}
