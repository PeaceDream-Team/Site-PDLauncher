import {
  Zap,
  Download,
  Palette,
  SlidersHorizontal,
  ShieldCheck,
  Play,
  User,
  Search,
} from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "一键启动",
    desc: "版本与整合包快捷启动，点一下，直接进游戏。",
    visual: (
      <div className="space-y-2.5">
        <div className="rounded-xl bg-gradient-to-r from-launcher-accent-soft to-launcher-card-soft p-3">
          <div className="text-xs font-semibold text-launcher-text">欢迎回来，Player</div>
          <div className="mt-0.5 text-[11px] text-launcher-muted">选择版本，一键启动游戏</div>
        </div>
        {[
          { name: "26.3", tag: "正式版 · 2026/9/15" },
          { name: "1.21.11", tag: "正式版 · 2025/12/9" },
        ].map((v) => (
          <div
            key={v.name}
            className="flex items-center justify-between rounded-xl border border-launcher-border bg-launcher-card px-3 py-2.5"
          >
            <div>
              <div className="text-sm font-bold text-launcher-text">{v.name}</div>
              <div className="mt-0.5 text-[10px] text-launcher-muted">{v.tag}</div>
            </div>
            <div className="flex items-center gap-1.5 rounded-lg bg-launcher-accent px-3 py-1.5 text-xs font-medium text-white">
              <Play className="h-3 w-3 fill-current" />
              启动
            </div>
          </div>
        ))}
        <div className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-launcher-accent text-sm font-semibold text-white">
          <Play className="h-4 w-4 fill-current" />
          启动游戏
        </div>
      </div>
    ),
  },
  {
    icon: Download,
    title: "下载中心",
    desc: "版本、模组、整合包一键获取，省心省力。",
    visual: (
      <div className="space-y-2.5">
        <div className="flex flex-wrap gap-1.5">
          {["游戏版本", "模组", "整合包", "光影", "材质包"].map((c, i) => (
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
        <div className="flex items-center gap-1.5 rounded-lg border border-launcher-border bg-launcher-card px-2.5 py-2 text-[11px] text-launcher-muted">
          <Search className="h-3 w-3" />
          搜索游戏版本
        </div>
        {[
          { name: "26.3", tag: "正式版 · 2026/9/15" },
          { name: "26.2", tag: "正式版 · 2026/6/16" },
          { name: "1.21.11", tag: "正式版 · 2025/12/9" },
        ].map((v) => (
          <div
            key={v.name}
            className="flex items-center justify-between rounded-xl border border-launcher-border bg-launcher-card px-3 py-2"
          >
            <div>
              <div className="text-sm font-bold text-launcher-text">{v.name}</div>
              <div className="mt-0.5 text-[10px] text-launcher-muted">{v.tag}</div>
            </div>
            <div className="rounded-lg bg-launcher-accent px-3 py-1.5 text-xs font-medium text-white">
              安装
            </div>
          </div>
        ))}
      </div>
    ),
  },
  {
    icon: Palette,
    title: "外观自由",
    desc: "主题配色、动态背景随心换，做出你的专属风格。",
    visual: (
      <div className="space-y-3">
        <div className="rounded-xl border border-launcher-border bg-launcher-card p-3">
          <div className="text-xs font-semibold text-launcher-text">主题配色</div>
          <div className="mt-3 flex flex-wrap gap-2.5">
            {["#2ea043", "#3b82f6", "#eab308", "#f97316", "#ef4444", "#a855f7"].map(
              (c) => (
                <div
                  key={c}
                  className="h-8 w-8 rounded-full border border-launcher-border"
                  style={{ backgroundColor: c }}
                />
              )
            )}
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
    ),
  },
  {
    icon: SlidersHorizontal,
    title: "智能配置",
    desc: "Java 路径与内存自动分配，无需手动折腾。",
    visual: (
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
            {["2 GB", "4 GB", "6 GB", "8 GB"].map((r, i) => (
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
    ),
  },
  {
    icon: ShieldCheck,
    title: "账号接入",
    desc: "Microsoft 与皮肤站账户无缝登录，进度与皮肤同步。",
    visual: (
      <div className="space-y-3">
        <div className="flex items-center gap-3 rounded-xl border border-launcher-border bg-launcher-card px-3 py-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-400 text-sm font-bold text-white">
            P
          </div>
          <div>
            <div className="text-sm font-semibold text-launcher-text">Player</div>
            <div className="mt-0.5 text-[11px] text-launcher-muted">已登录 · 正版</div>
          </div>
          <div className="ml-auto flex h-6 items-center gap-1 rounded-full bg-launcher-accent-soft px-2 text-[11px] font-medium text-launcher-accent">
            <span className="h-1.5 w-1.5 rounded-full bg-launcher-accent" />
            在线
          </div>
        </div>
        <div className="flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-launcher-border bg-launcher-card text-sm font-medium text-launcher-text">
          <User className="h-4 w-4 text-launcher-accent" />
          使用 Microsoft 帐户登录
        </div>
        <div className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-launcher-accent text-sm font-semibold text-white">
          <ShieldCheck className="h-4 w-4" />
          登录皮肤站
        </div>
      </div>
    ),
  },
];

export default function FeatureShowcase() {
  return (
    <>
      {features.map((f, i) => (
        <section
          key={f.title}
          className="relative flex items-center overflow-hidden"
          style={{ height: "100vh" }}
        >
          <div className="mx-auto grid w-full max-w-6xl items-center gap-8 px-5 lg:grid-cols-2 lg:gap-16">
            <div className={i % 2 === 1 ? "lg:order-2" : ""}>
              <div className="flex items-center gap-3">
                <span className="text-sm font-semibold tracking-widest text-accent">
                  0{i + 1}
                </span>
                <span className="h-px w-8 bg-line" />
                <span className="text-xs font-medium text-muted">FEATURES</span>
              </div>
              <div className="mt-6 flex h-12 w-12 items-center justify-center rounded-xl bg-accent-soft text-accent">
                <f.icon className="h-6 w-6" strokeWidth={1.75} />
              </div>
              <h3 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">
                {f.title}
              </h3>
              <p className="mt-3 max-w-md text-base leading-relaxed text-muted sm:text-lg">
                {f.desc}
              </p>
            </div>
            <div
              className={`rounded-2xl bg-launcher-bg p-4 ring-1 ring-black/5 ${
                i % 2 === 1 ? "lg:order-1" : ""
              }`}
            >
              {f.visual}
            </div>
          </div>
        </section>
      ))}
    </>
  );
}
