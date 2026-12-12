import Link from "next/link";

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-20">
      <Link
        href="/"
        className="inline-flex items-center gap-1 text-sm text-muted transition-colors hover:text-fg"
      >
        ← 返回首页
      </Link>

      <h1 className="mt-6 text-3xl font-semibold tracking-tight sm:text-4xl">
        隐私政策
      </h1>
      <p className="mt-3 text-sm text-muted">更新日期：2026 年 12 月 12 日</p>

      <div className="mt-10 space-y-8 text-[15px] leading-relaxed text-muted">
        <section>
          <h2 className="mb-2 text-lg font-semibold text-fg">一、引言</h2>
          <p>
            PeaceDream 和梦团队（以下简称「我们」）是 PDLauncher（以下简称「本软件」）的开发与运营主体。我们十分重视您的个人信息与隐私保护，本隐私政策旨在说明我们如何收集、使用、存储和保护您的信息。
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-lg font-semibold text-fg">二、我们收集的信息</h2>
          <ol className="list-decimal space-y-1.5 pl-5">
            <li>
              账户信息：当您登录 Microsoft 账户或皮肤站账户时，我们可能获取您的游戏昵称、UUID 及头像等公开信息。
            </li>
            <li>
              使用数据：为改进产品体验，我们可能收集您的软件版本、操作系统、崩溃日志等运行信息。
            </li>
            <li>
              您主动提供的信息：当您通过 QQ 群或其他渠道联系我们时，您主动提供的昵称、反馈内容等信息。
            </li>
          </ol>
        </section>

        <section>
          <h2 className="mb-2 text-lg font-semibold text-fg">三、我们如何使用信息</h2>
          <ol className="list-decimal space-y-1.5 pl-5">
            <li>用于验证正版账户、同步游戏进度与皮肤。</li>
            <li>用于诊断和修复软件故障、改进功能与体验。</li>
            <li>用于响应用户反馈与提供支持。</li>
          </ol>
        </section>

        <section>
          <h2 className="mb-2 text-lg font-semibold text-fg">四、信息的共享</h2>
          <p>
            我们不会向任何无关第三方出售您的个人信息。仅在以下情形共享：
          </p>
          <ol className="list-decimal space-y-1.5 pl-5">
            <li>
              为实现账户登录与皮肤同步，与 Microsoft 及皮肤站等必要第三方进行数据交互。
            </li>
            <li>依据法律法规、司法或行政机关的强制性要求。</li>
          </ol>
        </section>

        <section>
          <h2 className="mb-2 text-lg font-semibold text-fg">五、信息的存储与安全</h2>
          <p>
            我们采用合理的技术与管理措施保护您的信息安全，防止信息被未经授权地访问、泄露或篡改。您的登录凭证仅在本地保存，我们不会存储您的账户密码。
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-lg font-semibold text-fg">六、您的权利</h2>
          <p>
            您有权访问、更正或删除我们持有的您的个人信息。您可以通过本政策末尾的联系方式向我们提出请求。
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-lg font-semibold text-fg">七、未成年人保护</h2>
          <p>
            我们鼓励未成年人在监护人指导下使用本软件。如您为未成年人，请在监护人同意后使用并理解本政策内容。
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-lg font-semibold text-fg">八、政策更新</h2>
          <p>
            我们可能适时更新本隐私政策，更新后将在本页面公布。重大变更将通过适当方式通知您。
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-lg font-semibold text-fg">九、联系我们</h2>
          <p>如您对本隐私政策有任何疑问，欢迎通过官方 QQ 群或 GitHub 与我们联系。</p>
        </section>
      </div>
    </main>
  );
}
