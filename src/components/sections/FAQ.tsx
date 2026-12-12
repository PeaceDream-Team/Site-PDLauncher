import SectionHeader from "@/components/ui/SectionHeader";
import AccordionItem from "@/components/ui/AccordionItem";

const faqs = [
  {
    question: "PDLauncher 是什么？",
    answer:
      "PDLauncher 是一款轻量、高速的 Minecraft 启动器，帮你下载、管理和启动游戏版本与整合包，同时提供丰富的外观自定义选项。",
  },
  {
    question: "支持哪些 Minecraft 版本？",
    answer:
      "支持原版、Forge、Fabric 等主流加载器，覆盖新旧多个游戏版本，可自由安装与切换。",
  },
  {
    question: "需要付费吗？",
    answer:
      "完全免费，无广告。只需登录你的 Microsoft 正版帐户即可畅玩。",
  },
  {
    question: "如何安装？",
    answer:
      "下载 Windows 版本后解压运行，首次启动会自动安装所需运行环境，跟着提示走即可。",
  },
  {
    question: "可以自定义外观吗？",
    answer:
      "可以。支持自定义背景图片、GIF 和视频，调整圆角、文字颜色、深浅主题与背景模糊，做出属于你的专属界面。",
  },
];

export default function FAQ() {
  return (
    <section
      className="relative flex items-center"
      style={{ height: "100vh" }}
    >
      <div className="mx-auto w-full max-w-3xl px-5">
        <SectionHeader eyebrow="FAQ" title="常见问题" />
        <div className="mt-10 space-y-3">
          {faqs.map((f) => (
            <AccordionItem
              key={f.question}
              question={f.question}
              answer={f.answer}
            />
          ))}
        </div>
        <div className="mt-10 border-t border-line-soft pt-6">
          <div className="flex flex-col items-center gap-3 text-xs text-muted">
            <div className="flex gap-4">
              <a
                href="https://www.peacedream.fun"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-fg"
              >
                门户首页
              </a>
              <a href="/privacy" className="transition-colors hover:text-fg">
                隐私政策
              </a>
              <a href="/terms" className="transition-colors hover:text-fg">
                使用条款
              </a>
            </div>
            <span>© 2026 PeaceDream 和梦团队. All rights reserved.</span>
          </div>
        </div>
      </div>
    </section>
  );
}
