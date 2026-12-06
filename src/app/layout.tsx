import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PDLauncher · 更快的 Minecraft 启动器",
  description:
    "PDLauncher 是一款轻量、高速的 Minecraft 启动器，支持版本与整合包管理、Mod 下载、高度自定义外观，以及 Java 与内存智能配置。",
};

const themeScript = `
try {
  var t = localStorage.getItem('theme');
  if (t === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
  }
} catch (e) {}
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="zh-CN" className="h-full antialiased" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          async
          src="https://cdn.jsdelivr.net/npm/@tencent-ai/workbuddy-analytics@latest/lib/analytics.global.js"
        />
      </head>
      <body className="min-h-full flex flex-col bg-bg text-fg">{children}</body>
    </html>
  );
}
