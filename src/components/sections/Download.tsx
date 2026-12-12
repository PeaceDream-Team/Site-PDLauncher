import { Download as DownloadIcon, Users } from "lucide-react";

const DOWNLOAD_URL = "https://yepstudio.lanzoum.com/i4Z3g4jg66tg";
const DOWNLOAD_PWD = "38q1";
const GROUP_URL =
  "https://qm.qq.com/cgi-bin/qm/qr?k=xr8RThbRXCmCRokfVJVgDKTvWGGvp4ji&jump_from=webapi&authKey=PNsog96vGgJMYm/VLADCdJdKMnAaqBsy80G4h8bkjzwbPyQolrfmqgCWmyhPHAlk";

const btnCls =
  "inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-medium text-white shadow-[0_8px_32px_rgba(59,130,246,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent-2";

export default function Download() {
  return (
    <section
      className="relative flex items-center"
      style={{ height: "100vh" }}
    >
      <div className="mx-auto w-full max-w-6xl px-5">
        <div className="glass-card relative overflow-hidden px-6 py-12 text-center sm:py-16">
          <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-accent/20 blur-3xl" />
          <div className="absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-accent/20 blur-3xl" />

          <div className="relative mx-auto flex max-w-5xl flex-col items-center gap-8">
            <div>
              <h2 className="text-3xl font-semibold tracking-tight text-gradient sm:text-4xl">
                下载
              </h2>
              <p className="mt-3 text-base text-muted">
                下载 PDLauncher，开启你的 Minecraft 之旅。
              </p>
            </div>

            <div className="grid w-full gap-5 sm:grid-cols-2">
              <div className="flex flex-col items-center gap-4 rounded-2xl border border-line-soft bg-surface/50 p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-soft text-accent">
                  <DownloadIcon className="h-6 w-6" strokeWidth={1.75} />
                </div>
                <div>
                  <div className="text-lg font-semibold">下载客户端</div>
                  <div className="mt-1 text-sm text-muted">Windows 版 · v1.0.3</div>
                </div>
                <a
                  href={DOWNLOAD_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={btnCls}
                >
                  <DownloadIcon className="h-4 w-4" strokeWidth={2} />
                  前往下载
                </a>
                <div className="text-sm text-muted">
                  提取密码：
                  <span className="font-semibold text-accent">{DOWNLOAD_PWD}</span>
                </div>
              </div>

              <div className="flex flex-col items-center gap-4 rounded-2xl border border-line-soft bg-surface/50 p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-soft text-accent">
                  <Users className="h-6 w-6" strokeWidth={1.75} />
                </div>
                <div>
                  <div className="text-lg font-semibold">加入群聊</div>
                  <div className="mt-1 text-sm text-muted">获取最新动态与反馈支持</div>
                </div>
                <a
                  href={GROUP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={btnCls}
                >
                  <Users className="h-4 w-4" strokeWidth={2} />
                  加入群聊
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
