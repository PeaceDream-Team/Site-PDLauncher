"use client";

import { useState } from "react";
import {
  Home,
  Download,
  LayoutGrid,
  Palette,
  Settings,
  Play,
  Search,
  Minus,
  Square,
  X,
} from "lucide-react";

const tabs = [
  { label: "首页", icon: Home },
  { label: "下载中心", icon: Download },
  { label: "功能", icon: LayoutGrid },
  { label: "外观", icon: Palette },
  { label: "设置", icon: Settings },
];

function SideNav({ active, setActive }: { active: number; setActive: (i: number) => void }) {
  return (
    <div className="flex w-44 shrink-0 flex-col border-r border-launcher-border bg-launcher-sidebar">
      <div className="px-4 pt-4">
        <div className="flex items-center gap-2">
          <img src="/logo.png" alt="" className="h-8 w-8 shrink-0 rounded-lg" />
          <div className="leading-tight">
            <div className="text-sm font-bold text-launcher-text">PDLauncher</div>
            <div className="whitespace-nowrap text-[10px] text-launcher-muted">Minecraft Launcher</div>
          </div>
        </div>
      </div>
      <nav className="mt-4 flex flex-col gap-1 px-2">
        {tabs.map((tab, i) => {
          const Icon = tab.icon;
          const activeTab = i === active;
          return (
            <button
              key={tab.label}
              type="button"
              onClick={() => setActive(i)}
              className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-left text-xs transition-colors ${
                activeTab
                  ? "bg-launcher-accent-soft font-medium text-launcher-accent"
                  : "text-launcher-muted hover:bg-launcher-input"
              }`}
            >
              <Icon className="h-4 w-4" strokeWidth={2} />
              {tab.label}
            </button>
          );
        })}
      </nav>
      <div className="mt-auto px-4 pb-3 text-[10px] text-launcher-muted">正式版 1.0.2</div>
    </div>
  );
}

function PageHeader({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="flex items-start justify-between">
      <div>
        <div className="text-lg font-bold text-launcher-text">{title}</div>
        <div className="mt-0.5 text-xs text-launcher-muted">{subtitle}</div>
      </div>
      <div className="flex items-center gap-2 rounded-full border border-launcher-border bg-launcher-card px-2.5 py-1">
        <div className="flex h-5 w-5 items-center justify-center rounded-full bg-amber-400 text-[10px] font-bold text-white">
          P
        </div>
        <span className="text-xs text-launcher-text">Player</span>
        <span className="text-launcher-muted">▾</span>
      </div>
    </div>
  );
}

function HomeTab() {
  const versions = [
    { name: "26.3", tag: "正式版 · 2026/9/15" },
    { name: "1.21.11", tag: "正式版 · 2025/12/9" },
  ];
  return (
    <div className="space-y-3">
      <div className="rounded-xl bg-gradient-to-r from-launcher-accent-soft to-launcher-card-soft p-3">
        <div className="text-xs font-semibold text-launcher-text">欢迎回来，Player</div>
        <div className="mt-0.5 text-[11px] text-launcher-muted">选择版本，一键启动游戏</div>
      </div>
      {versions.map((v) => (
        <div
          key={v.name}
          className="flex items-center justify-between rounded-xl border border-launcher-border bg-launcher-card px-3 py-2.5"
        >
          <div>
            <div className="text-sm font-bold text-launcher-text">{v.name}</div>
            <div className="mt-0.5 text-[10px] text-launcher-muted">{v.tag}</div>
          </div>
          <button
            type="button"
            className="flex items-center gap-1.5 rounded-lg bg-launcher-accent px-3 py-1.5 text-xs font-medium text-white"
          >
            <Play className="h-3 w-3 fill-current" />
            启动
          </button>
        </div>
      ))}
      <button
        type="button"
        className="flex h-10 w-full items-center justify-center gap-2 rounded-xl bg-launcher-accent text-sm font-semibold text-white"
      >
        <Play className="h-4 w-4 fill-current" />
        启动游戏
      </button>
    </div>
  );
}

function DownloadTab() {
  const versions = [
    { name: "26.3", tag: "正式版 · 2026/9/15" },
    { name: "26.2", tag: "正式版 · 2026/6/16" },
    { name: "1.21.11", tag: "正式版 · 2025/12/9" },
  ];
  const cats = ["游戏版本", "模组", "整合包", "光影", "材质包"];
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-1.5">
        {cats.map((c, i) => (
          <span
            key={c}
            className={`rounded-full px-2.5 py-1 text-[11px] ${
              i === 0
                ? "border border-launcher-border bg-launcher-card font-medium text-launcher-text"
                : "text-launcher-muted"
            }`}
          >
            {c}
          </span>
        ))}
      </div>
      <div className="flex items-center gap-2">
        <div className="flex items-center gap-1.5 rounded-lg border border-launcher-border bg-launcher-card px-2.5 py-1.5 text-[11px] text-launcher-muted">
          <Search className="h-3 w-3" />
          搜索游戏版本
        </div>
      </div>
      <div className="space-y-1.5">
        {versions.map((v) => (
          <div
            key={v.name}
            className="flex items-center justify-between rounded-xl border border-launcher-border bg-launcher-card px-3 py-2"
          >
            <div>
              <div className="text-sm font-bold text-launcher-text">{v.name}</div>
              <div className="mt-0.5 text-[10px] text-launcher-muted">{v.tag}</div>
            </div>
            <button
              type="button"
              className="rounded-lg bg-launcher-accent px-3 py-1.5 text-xs font-medium text-white"
            >
              安装
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function FeatureTab() {
  return (
    <div className="space-y-3">
      <div className="rounded-xl border border-launcher-border bg-launcher-card p-3">
        <div className="text-xs font-semibold text-launcher-text">直链下载</div>
        <div className="mt-0.5 text-[10px] text-launcher-muted">
          粘贴链接，选择存放位置，多线程高速下载
        </div>
        <div className="mt-3 space-y-2">
          <div className="rounded-lg border border-launcher-border bg-launcher-input px-2.5 py-2 text-[11px] text-launcher-muted">
            https://example.com/foo.jar
          </div>
          <div className="flex items-center gap-2">
            <div className="flex-1 rounded-lg border border-launcher-border bg-launcher-input px-2.5 py-2 text-[11px] text-launcher-muted">
              保存到
            </div>
            <span className="rounded-lg border border-launcher-border bg-launcher-card px-2.5 py-2 text-[11px] text-launcher-muted">
              浏览…
            </span>
          </div>
        </div>
        <div className="mt-3 flex h-9 w-full items-center justify-center rounded-lg bg-launcher-accent text-xs font-medium text-white">
          开始下载
        </div>
      </div>
      <div className="rounded-xl border border-launcher-border bg-launcher-card p-3">
        <div className="flex items-center justify-between">
          <div className="text-xs font-semibold text-launcher-text">拖入历史</div>
          <span className="text-[10px] text-launcher-muted">共 0 个</span>
        </div>
        <div className="mt-2 rounded-lg border border-dashed border-launcher-border py-4 text-center text-[10px] text-launcher-muted">
          还没有拖进来过文件
        </div>
      </div>
    </div>
  );
}

function AppearanceTab() {
  const swatches = ["#2ea043", "#3b82f6", "#eab308", "#f97316", "#ef4444", "#a855f7"];
  return (
    <div className="space-y-3">
      <div className="rounded-xl border border-launcher-border bg-launcher-card p-3">
        <div className="text-xs font-semibold text-launcher-text">主题配色</div>
        <div className="mt-3 flex flex-wrap gap-2.5">
          {swatches.map((c) => (
            <div
              key={c}
              className="h-7 w-7 rounded-full border border-launcher-border"
              style={{ backgroundColor: c }}
            />
          ))}
        </div>
      </div>
      <div className="rounded-xl border border-launcher-border bg-launcher-card p-3">
        <div className="text-xs font-semibold text-launcher-text">背景</div>
        <div className="mt-3 flex items-center gap-2">
          <div className="rounded-lg bg-launcher-accent-soft px-2.5 py-1.5 text-[11px] font-medium text-launcher-accent">
            图片 / 视频
          </div>
          <div className="rounded-lg border border-launcher-border px-2.5 py-1.5 text-[11px] text-launcher-muted">
            纯色
          </div>
        </div>
      </div>
    </div>
  );
}

function SettingsTab() {
  const ram = ["2 GB", "4 GB", "6 GB", "8 GB"];
  return (
    <div className="space-y-3">
      <div className="rounded-xl border border-launcher-border bg-launcher-card p-3">
        <div className="text-xs font-semibold text-launcher-text">Java 路径</div>
        <div className="mt-2 rounded-lg border border-launcher-border bg-launcher-input px-2.5 py-2">
          <div className="text-[11px] font-medium text-launcher-text">Java 21 (21.0.1)</div>
          <div className="mt-0.5 truncate text-[10px] text-launcher-muted">
            C:\Program Files\Java\jdk-21\bin\javaw.exe
          </div>
        </div>
      </div>
      <div className="rounded-xl border border-launcher-border bg-launcher-card p-3">
        <div className="text-xs font-semibold text-launcher-text">内存分配</div>
        <div className="mt-2.5 grid grid-cols-4 gap-1.5">
          {ram.map((r, i) => (
            <div
              key={r}
              className={`rounded-lg px-2 py-2 text-center text-[11px] ${
                i === 3
                  ? "bg-launcher-accent font-medium text-white"
                  : "border border-launcher-border text-launcher-muted"
              }`}
            >
              {r}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function LauncherWindow() {
  const [active, setActive] = useState(0);

  return (
    <div className="overflow-hidden rounded-xl bg-launcher-card shadow-[0_24px_80px_rgba(0,0,0,0.18)] ring-1 ring-black/10">
      <div className="flex items-center justify-between border-b border-launcher-border bg-launcher-input">
        <div className="flex items-center gap-2 pl-3">
          <img src="/logo.png" alt="" className="h-4 w-4 rounded-sm" />
          <span className="text-xs font-medium text-launcher-text">PDLauncher</span>
        </div>
        <div className="flex items-center">
          <span className="flex h-9 w-11 items-center justify-center text-launcher-muted transition-colors hover:bg-launcher-card-soft">
            <Minus className="h-4 w-4" strokeWidth={1.75} />
          </span>
          <span className="flex h-9 w-11 items-center justify-center text-launcher-muted transition-colors hover:bg-launcher-card-soft">
            <Square className="h-3 w-3" strokeWidth={1.75} />
          </span>
          <span className="flex h-9 w-11 items-center justify-center text-launcher-muted transition-colors hover:bg-red-500 hover:text-white">
            <X className="h-4 w-4" strokeWidth={1.75} />
          </span>
        </div>
      </div>
      <div className="flex">
        <SideNav active={active} setActive={setActive} />
        <div className="flex h-[420px] flex-1 flex-col bg-launcher-bg p-4">
          <div key={active} className="animate-fade-in-up flex flex-1 flex-col">
            {active === 0 && (
              <>
                <PageHeader title="首页" subtitle="启动游戏" />
                <div className="mt-3">
                  <HomeTab />
                </div>
              </>
            )}
            {active === 1 && (
              <>
                <PageHeader title="下载中心" subtitle="游戏版本、模组、整合包、光影与材质包" />
                <div className="mt-3">
                  <DownloadTab />
                </div>
              </>
            )}
            {active === 2 && (
              <>
                <PageHeader title="功能" subtitle="直链下载、自动拖拽加入历史" />
                <div className="mt-3">
                  <FeatureTab />
                </div>
              </>
            )}
            {active === 3 && (
              <>
                <PageHeader title="外观" subtitle="主题配色与背景" />
                <div className="mt-3">
                  <AppearanceTab />
                </div>
              </>
            )}
            {active === 4 && (
              <>
                <PageHeader title="设置" subtitle="Java 与内存配置" />
                <div className="mt-3">
                  <SettingsTab />
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
