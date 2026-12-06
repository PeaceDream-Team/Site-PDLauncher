"use client";

import { useState } from "react";
import {
  Home,
  Download,
  Palette,
  Settings2,
  Play,
  User,
} from "lucide-react";

const tabs = [
  { label: "首页", icon: Home },
  { label: "下载中心", icon: Download },
  { label: "外观", icon: Palette },
  { label: "设置", icon: Settings2 },
];

function HomeTab() {
  const versions = [
    { name: "Infinity", tag: "1.20.1 · Forge" },
    { name: "天际之城", tag: "1.20.1 · Fabric" },
    { name: "征程无涯", tag: "1.19.2 · Forge" },
  ];
  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm font-medium">欢迎回来</div>
          <div className="mt-0.5 text-[11px] text-muted">选择版本，一键启动</div>
        </div>
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent-soft text-xs font-semibold text-accent">
          P
        </div>
      </div>
      <div className="mt-4 space-y-2.5">
        {versions.map((v) => (
          <div
            key={v.name}
            className="flex items-center justify-between rounded-xl border border-line-soft bg-subtle px-3 py-2.5"
          >
            <div>
              <div className="text-xs font-medium">{v.name}</div>
              <div className="mt-0.5 text-[10px] text-muted">{v.tag}</div>
            </div>
            <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-accent text-white">
              <Play className="h-3 w-3 fill-current" />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 flex h-9 w-full items-center justify-center gap-2 rounded-lg bg-accent text-sm font-medium text-white shadow-[0_8px_24px_rgba(59,130,246,0.4)]">
        <Play className="h-3.5 w-3.5 fill-current" />
        启动游戏
      </div>
    </div>
  );
}

function DownloadTab() {
  const mods = [
    { name: "Fabric API", tag: "1.20.1", progress: "100%" },
    { name: "Sodium", tag: "渲染优化", progress: "64%" },
    { name: "Iris Shaders", tag: "光影", progress: "0%" },
  ];
  return (
    <div>
      <div className="flex items-center justify-between">
        <div className="text-sm font-medium">Mod 下载</div>
        <div className="rounded-lg border border-line-soft px-2 py-1 text-[10px] text-muted">
          Fabric
        </div>
      </div>
      <div className="mt-4 space-y-2.5">
        {mods.map((m) => (
          <div
            key={m.name}
            className="rounded-xl border border-line-soft bg-subtle px-3 py-2.5"
          >
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs font-medium">{m.name}</div>
                <div className="mt-0.5 text-[10px] text-muted">{m.tag}</div>
              </div>
              <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-accent text-white">
                <Download className="h-3 w-3" />
              </div>
            </div>
            {m.progress !== "0%" && (
              <div className="mt-2 h-1 overflow-hidden rounded-full bg-track">
                <div
                  className="h-full accent-gradient"
                  style={{ width: m.progress }}
                />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function AppearanceTab() {
  const swatches = [
    "#3b82f6",
    "#22c55e",
    "#eab308",
    "#f97316",
    "#ef4444",
    "#a855f7",
  ];
  return (
    <div>
      <div className="text-sm font-medium">主题配色</div>
      <div className="mt-4 flex flex-wrap gap-3">
        {swatches.map((c) => (
          <div
            key={c}
            className="h-8 w-8 rounded-full border border-line"
            style={{ backgroundColor: c }}
          />
        ))}
      </div>
      <div className="mt-6 text-sm font-medium">背景模糊</div>
      <div className="mt-4 flex items-center gap-3">
        <div className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-track">
          <div className="h-full w-2/3 rounded-full accent-gradient" />
        </div>
        <span className="text-[11px] text-muted">8 px</span>
      </div>
      <div className="mt-6 flex items-center gap-2">
        <div className="rounded-lg border border-line-soft bg-accent-soft px-2.5 py-1.5 text-[10px] font-medium text-accent">
          视频循环 · BETA
        </div>
        <div className="rounded-lg border border-line-soft px-2.5 py-1.5 text-[10px] text-muted">
          恢复默认
        </div>
      </div>
    </div>
  );
}

function SettingsTab() {
  const ram = ["2 GB", "4 GB", "6 GB", "8 GB"];
  return (
    <div>
      <div className="text-sm font-medium">Java 路径</div>
      <div className="mt-3 rounded-xl border border-line-soft bg-subtle px-3 py-2.5">
        <div className="text-[11px] font-medium">Java 17 (17.0.2)</div>
        <div className="mt-0.5 truncate text-[10px] text-muted">
          C:\Program Files\Java\jdk-17\bin\javaw.exe
        </div>
      </div>
      <div className="mt-3 flex items-center gap-2">
        <div className="rounded-lg bg-accent-soft px-2.5 py-1.5 text-[10px] font-medium text-accent">
          自动选择
        </div>
        <div className="rounded-lg border border-line-soft px-2.5 py-1.5 text-[10px] text-muted">
          手动选择
        </div>
      </div>
      <div className="mt-6 text-sm font-medium">内存分配</div>
      <div className="mt-3 grid grid-cols-4 gap-2">
        {ram.map((r, i) => (
          <div
            key={r}
            className={`rounded-lg px-2 py-2 text-center text-[11px] ${
              i === 3
                ? "bg-accent font-medium text-white"
                : "border border-line-soft text-muted"
            }`}
          >
            {r}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function LauncherWindow() {
  const [active, setActive] = useState(0);
  const ActiveIcon = tabs[active].icon;

  return (
    <div className="glass-card relative overflow-hidden p-2 shadow-[0_24px_80px_rgba(0,0,0,0.5)]">
      <div className="flex items-center gap-2 border-b border-line-soft px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#f87171]" />
        <span className="h-3 w-3 rounded-full bg-[#fbbf24]" />
        <span className="h-3 w-3 rounded-full bg-[#34d399]" />
        <span className="ml-3 text-xs font-medium text-muted">PDLauncher</span>
      </div>

      <div className="flex">
        <div className="flex w-32 shrink-0 flex-col gap-1 border-r border-line-soft p-3">
          {tabs.map((tab, i) => (
            <button
              key={tab.label}
              type="button"
              onClick={() => setActive(i)}
              className={`flex items-center gap-2 whitespace-nowrap rounded-lg px-2.5 py-2 text-[11px] transition-colors ${
                i === active
                  ? "bg-accent-soft font-medium text-accent"
                  : "text-muted hover:text-fg"
              }`}
            >
              <tab.icon className="h-3.5 w-3.5 shrink-0" strokeWidth={2} />
              {tab.label}
            </button>
          ))}
        </div>

        <div className="min-h-[420px] flex-1 p-4">
          <div className="mb-4 flex items-center gap-2 text-xs text-muted">
            <ActiveIcon className="h-3.5 w-3.5" />
            {tabs[active].label}
          </div>
          {active === 0 && <HomeTab />}
          {active === 1 && <DownloadTab />}
          {active === 2 && <AppearanceTab />}
          {active === 3 && <SettingsTab />}
        </div>
      </div>
    </div>
  );
}
