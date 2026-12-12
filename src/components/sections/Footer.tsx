export default function Footer() {
  return (
    <footer className="border-t border-line-soft">
      <div className="mx-auto max-w-6xl px-5 py-12">
        <div className="flex items-start gap-2 text-xs leading-relaxed text-muted">
          <span className="mt-0.5 text-accent">◇</span>
          <p>
            PDLauncher 是一个非官方的 Minecraft
            启动器，与 Mojang Studios、Microsoft
            及其在中国大陆的代理公司之间并无任何从属或关联关系。
          </p>
        </div>

        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted">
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
          <a href="#faq" className="transition-colors hover:text-fg">
            常见问题
          </a>
        </div>

        <div className="mt-8 flex flex-col gap-4 border-t border-line-soft pt-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="PDLauncher" className="h-9 w-9 rounded-lg" />
            <div>
              <div className="text-sm font-semibold">PDLauncher 启动器</div>
              <div className="mt-0.5 text-xs text-muted">
                更快 · 更方便 · 更有个性
              </div>
            </div>
          </div>

          <div className="text-xs text-muted">
            © 2026 PeaceDream 和梦团队. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
