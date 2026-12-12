import Link from "next/link";

export default function TermsPage() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-20">
      <Link
        href="/"
        className="inline-flex items-center gap-1 text-sm text-muted transition-colors hover:text-fg"
      >
        ← 返回首页
      </Link>

      <h1 className="mt-6 text-3xl font-semibold tracking-tight sm:text-4xl">
        使用条款
      </h1>
      <p className="mt-3 text-sm text-muted">更新日期：2026 年 12 月 12 日</p>

      <div className="mt-10 space-y-8 text-[15px] leading-relaxed text-muted">
        <section>
          <h2 className="mb-2 text-lg font-semibold text-fg">一、引言</h2>
          <p>
            欢迎使用 PDLauncher。本使用条款（以下简称「本条款」）由您与 PeaceDream 和梦团队（以下简称「我们」）就使用 PDLauncher（以下简称「本软件」）所订立。
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-lg font-semibold text-fg">二、服务说明</h2>
          <p>
            本软件是一款非官方的 Minecraft 启动器，提供游戏版本下载、管理、启动及外观自定义等功能。本软件免费提供，无广告。
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-lg font-semibold text-fg">三、用户责任</h2>
          <ol className="list-decimal space-y-1.5 pl-5">
            <li>
              您应通过合法途径获取 Minecraft 正版授权，并使用您本人拥有的正版账户登录。
            </li>
            <li>您不得利用本软件从事任何违反法律法规、侵犯他人权益的活动。</li>
            <li>
              您应妥善保管您的账户信息，因您自身原因造成的账户损失，由您自行承担。
            </li>
          </ol>
        </section>

        <section>
          <h2 className="mb-2 text-lg font-semibold text-fg">四、知识产权</h2>
          <p>
            本软件的代码、界面、图标及相关文档的知识产权归我们所有（法律法规另有规定或已注明出处的除外）。Minecraft 及相关商标归 Mojang Studios 和 Microsoft 所有。
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-lg font-semibold text-fg">五、第三方服务与版权声明</h2>
          <p>
            PDLauncher 是一个非官方的 Minecraft 启动器，与 Mojang Studios、Microsoft 及其在中国大陆的代理公司之间并无任何从属或关联关系。您使用本软件时可能涉及第三方服务（如 Microsoft 登录、皮肤站等），相关服务由第三方运营并适用其各自条款。
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-lg font-semibold text-fg">六、免责声明</h2>
          <p>
            本软件按「现状」提供。我们不对本软件的可用性、准确性、完整性作任何明示或默示的保证。因使用本软件产生的一切风险由您自行承担。
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-lg font-semibold text-fg">七、责任限制</h2>
          <p>
            在法律允许的最大范围内，我们不对因使用或无法使用本软件而产生的任何直接、间接、附带或衍生损失承担责任。
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-lg font-semibold text-fg">八、服务终止</h2>
          <p>
            我们有权在您违反本条款或法律法规时，终止或限制您对本软件的使用。
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-lg font-semibold text-fg">九、条款变更</h2>
          <p>
            我们可能适时更新本条款，更新后将在本页面公布。您继续使用本软件即视为接受更新后的条款。
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-lg font-semibold text-fg">十、联系我们</h2>
          <p>如您对本条款有任何疑问，欢迎通过官方 QQ 群或 GitHub 与我们联系。</p>
        </section>
      </div>
    </main>
  );
}
