import { Download as DownloadIcon } from "lucide-react";
import Button from "@/components/ui/Button";

export default function Download() {
  return (
    <section id="download" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <div className="glass-card relative overflow-hidden px-6 py-14 text-center sm:py-20">
          <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-accent/20 blur-3xl" />
          <div className="absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-accent/20 blur-3xl" />

          <div className="relative mx-auto flex max-w-2xl flex-col items-center gap-6">
            <h2 className="text-3xl font-semibold tracking-tight text-gradient sm:text-4xl">
              准备好了吗？
            </h2>

            <div className="flex flex-col items-center gap-2.5">
              <Button href="#" className="px-8 py-3.5 text-base">
                <DownloadIcon className="h-4 w-4" strokeWidth={2} />
                下载 Windows 版
              </Button>
              <span className="text-sm font-medium text-muted">
                当前版本 v1.0.2
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
