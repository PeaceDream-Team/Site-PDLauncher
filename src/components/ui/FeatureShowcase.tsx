import {
  Zap,
  Download,
  Palette,
  SlidersHorizontal,
  ShieldCheck,
  Play,
  User,
} from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";

const features = [
  {
    icon: Zap,
    title: "一键启动",
    desc: "版本与整合包快捷启动，点一下，直接进游戏。",
    visual: (
      <div className="space-y-3">
        {[
          { name: "Infinity", tag: "1.20.1 · Forge" },
          { name: "天际之城", tag: "1.20.1 · Fabric" },
        ].map((v) => (
          <div
            key={v.name}
            className="flex items-center justify-between rounded-xl border border-line-soft bg-subtle px-4 py-3"
          >
            <div>
              <div className="text-sm font-medium">{v.name}</div>
              <div className="mt-0.5 text-xs text-muted">{v.tag}</div>
            </div>
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-accent text-white">
              <Play className="h-3.5 w-3.5 fill-current" />
            </div>
          </div>
        ))}
        <div className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-accent text-sm font-medium text-white shadow-[0_8px_24px_rgba(59,130,246,0.4)]">
          <Play className="h-4 w-4 fill-current" />
          启动游戏
        </div>
      </div>
    ),
  },
  {
    icon: Download,
    title: "下载中心",
    desc: "Mod 与整合包一键获取，海量资源省心省力。",
    visual: (
      <div className="space-y-3">
        {[
          { name: "Fabric API", tag: "1.20.1", progress: "100%" },
          { name: "Sodium", tag: "渲染优化", progress: "64%" },
          { name: "Iris Shaders", tag: "光影", progress: "0%" },
        ].map((m) => (
          <div
            key={m.name}
            className="rounded-xl border border-line-soft bg-subtle px-4 py-3"
          >
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm font-medium">{m.name}</div>
                <div className="mt-0.5 text-xs text-muted">{m.tag}</div>
              </div>
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-accent text-white">
                <Download className="h-3.5 w-3.5" />
              </div>
            </div>
            {m.progress !== "0%" && (
              <div className="mt-2.5 h-1 overflow-hidden rounded-full bg-track">
                <div
                  className="h-full accent-gradient"
                  style={{ width: m.progress }}
                />
              </div>
            )}
          </div>
        ))}
      </div>
    ),
  },
  {
    icon: Palette,
    title: "外观自由",
    desc: "动态背景、圆角、配色随心换，做出你的专属风格。",
    visual: (
      <div>
        <div className="text-sm font-medium">主题配色</div>
        <div className="mt-4 flex flex-wrap gap-3">
          {[
            "#3b82f6",
            "#22c55e",
            "#eab308",
            "#f97316",
            "#ef4444",
            "#a855f7",
          ].map((c) => (
            <div
              key={c}
              className="h-9 w-9 rounded-full border border-line"
              style={{ backgroundColor: c }}
            />
          ))}
        </div>
        <div className="mt-7 text-sm font-medium">背景模糊</div>
        <div className="mt-4 flex items-center gap-3">
          <div className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-track">
            <div className="h-full w-2/3 rounded-full accent-gradient" />
          </div>
          <span className="text-xs text-muted">8 px</span>
        </div>
        <div className="mt-7 flex items-center gap-2">
          <div className="rounded-lg border border-line-soft bg-accent-soft px-3 py-1.5 text-xs font-medium text-accent">
            视频循环 · BETA
          </div>
          <div className="rounded-lg border border-line-soft px-3 py-1.5 text-xs text-muted">
            恢复默认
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
      <div>
        <div className="text-sm font-medium">Java 路径</div>
        <div className="mt-3 rounded-xl border border-line-soft bg-subtle px-4 py-3">
          <div className="text-sm font-medium">Java 17 (17.0.2)</div>
          <div className="mt-0.5 truncate text-xs text-muted">
            C:\Program Files\Java\jdk-17\bin\javaw.exe
          </div>
        </div>
        <div className="mt-3 flex items-center gap-2">
          <div className="rounded-lg bg-accent-soft px-3 py-1.5 text-xs font-medium text-accent">
            自动选择
          </div>
          <div className="rounded-lg border border-line-soft px-3 py-1.5 text-xs text-muted">
            手动选择
          </div>
        </div>
        <div className="mt-7 text-sm font-medium">内存分配</div>
        <div className="mt-3 grid grid-cols-4 gap-2">
          {["2 GB", "4 GB", "6 GB", "8 GB"].map((r, i) => (
            <div
              key={r}
              className={`rounded-lg px-2 py-2.5 text-center text-sm ${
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
    ),
  },
  {
    icon: ShieldCheck,
    title: "账号接入",
    desc: "Microsoft 帐户无缝登录，进度与皮肤同步。",
    visual: (
      <div>
        <div className="flex items-center gap-3 rounded-xl border border-line-soft bg-subtle px-4 py-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent-soft text-accent">
            <User className="h-5 w-5" />
          </div>
          <div>
            <div className="text-sm font-medium">Steve_Player</div>
            <div className="mt-0.5 text-xs text-muted">已登录 · 正版</div>
          </div>
          <div className="ml-auto flex h-6 items-center gap-1 rounded-full bg-green-500/15 px-2 text-[11px] font-medium text-green-600 dark:text-green-400">
            <span className="h-1.5 w-1.5 rounded-full bg-green-500 dark:bg-green-400" />
            在线
          </div>
        </div>
        <div className="mt-4 flex h-11 w-full items-center justify-center gap-2 rounded-lg border border-line text-sm font-medium text-fg">
          <ShieldCheck className="h-4 w-4 text-accent" />
          使用 Microsoft 帐户登录
        </div>
      </div>
    ),
  },
];

export default function FeatureShowcase() {
  return (
    <section id="features" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeader eyebrow="Features" title="为什么选择 PDLauncher" />
        <div className="mt-12 space-y-16 sm:space-y-24">
          {features.map((f, i) => (
            <div
              key={f.title}
              className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16"
            >
              <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-soft text-accent">
                  <f.icon className="h-6 w-6" strokeWidth={1.75} />
                </div>
                <h3 className="mt-5 text-2xl font-semibold tracking-tight sm:text-3xl">
                  {f.title}
                </h3>
                <p className="mt-3 max-w-md text-base leading-relaxed text-muted sm:text-lg">
                  {f.desc}
                </p>
              </div>
              <div
                className={`glass-card p-6 ${i % 2 === 1 ? "lg:order-1" : ""}`}
              >
                {f.visual}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
