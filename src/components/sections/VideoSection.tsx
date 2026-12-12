export default function VideoSection() {
  return (
    <section
      className="relative flex items-center"
      style={{ height: "100vh" }}
    >
      <div className="mx-auto w-full max-w-5xl px-5 pt-20">
        <div className="text-center">
          <div className="text-xs font-semibold tracking-[0.3em] text-accent">
            VIDEO
          </div>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
            产品介绍
          </h2>
        </div>

        <div className="mt-8 aspect-video w-full overflow-hidden rounded-2xl shadow-[0_24px_80px_rgba(0,0,0,0.18)] ring-1 ring-line-soft">
          <iframe
            src="https://player.bilibili.com/player.html?bvid=BV14zyAzJEGS&page=1&high_quality=1&danmaku=0&muted=1"
            className="h-full w-full"
            scrolling="no"
            frameBorder="no"
            allowFullScreen
            title="PDLauncher 介绍视频"
          />
        </div>
      </div>
    </section>
  );
}
