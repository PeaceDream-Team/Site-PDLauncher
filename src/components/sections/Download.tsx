import { Users } from "lucide-react";

const GROUP_URL =
  "https://qm.qq.com/cgi-bin/qm/qr?k=QyXKJuq3Fx8TvGhhSvdz2Hpsxs0W4wov&jump_from=webapi&authKey=9vhPReDeBeZGscQ+yI8356c1k38pUKAJKihMpFpw/XldvQELcRZK/NP95cQuFcPy";

export default function Download() {
  return (
    <section id="beta" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <div className="glass-card relative overflow-hidden px-6 py-14 text-center sm:py-20">
          <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-accent/20 blur-3xl" />
          <div className="absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-accent/20 blur-3xl" />

          <div className="relative mx-auto flex max-w-2xl flex-col items-center gap-6">
            <h2 className="text-3xl font-semibold tracking-tight text-gradient sm:text-4xl">
              参加内测
            </h2>

            <p className="text-base leading-relaxed text-muted sm:text-lg">
              抢先体验 PDLauncher，加入内测群获取最新版本与反馈支持。
            </p>

            <a
              href={GROUP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-8 py-3.5 text-base font-medium text-white shadow-[0_8px_32px_rgba(59,130,246,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent-2"
            >
              <Users className="h-4 w-4" strokeWidth={2} />
              加入内测群
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
