import { Download, ChevronRight } from "lucide-react";
import Button from "@/components/ui/Button";
import RotateWord from "@/components/ui/RotateWord";
import LauncherWindow from "@/components/ui/LauncherWindow";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28"
    >
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col items-start gap-6">
            <h1 className="text-4xl font-semibold leading-[1.15] tracking-tight text-fg sm:text-5xl lg:text-6xl">
              <RotateWord />
              <br />
              Minecraft 启动器
              <span className="ml-1.5 inline-block h-[0.2em] w-[0.2em] rounded-[3px] bg-accent align-baseline" />
            </h1>

            <p className="max-w-md text-base leading-relaxed text-muted sm:text-lg">
              下载、管理、启动，一步到位。
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <Button href="#download">
                <Download className="h-4 w-4" strokeWidth={2} />
                立即下载
              </Button>
              <Button href="#features" variant="ghost">
                了解更多
                <ChevronRight className="h-4 w-4" strokeWidth={2} />
              </Button>
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div className="absolute -inset-8 rounded-[32px] bg-accent/20 blur-3xl" />
            <div className="translate-x-[40%]">
              <LauncherWindow />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
