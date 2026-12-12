"use client";

import { useEffect, useState } from "react";
import { Menu, X, Download } from "lucide-react";
import Button from "@/components/ui/Button";
import ThemeToggle from "@/components/ui/ThemeToggle";

const links = [
  { href: "#home", label: "首页", index: 0 },
  { href: "#features", label: "特性", index: 2 },
  { href: "#download", label: "下载", index: 7 },
  { href: "#faq", label: "常见问题", index: 8 },
];

const goSlide = (index: number) => {
  const w = window as unknown as { __slideGo?: (i: number) => void };
  w.__slideGo?.(index);
};

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 backdrop-blur-md transition-colors duration-200 ${
        scrolled ? "bg-bg/80" : "bg-bg/40"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#home" className="flex items-center gap-2.5">
          <img src="/logo.png" alt="PDLauncher" className="h-8 w-8 rounded-lg" />
          <span className="text-base font-semibold tracking-tight">PDLauncher</span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                goSlide(link.index);
              }}
              className="rounded-lg px-3 py-2 text-sm text-muted transition-colors duration-200 hover:text-fg"
            >
              {link.label}
            </a>
          ))}
          <a
            href="https://www.peacedream.fun"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg px-3 py-2 text-sm text-muted transition-colors duration-200 hover:text-fg"
          >
            门户
          </a>
        </div>

        <div className="hidden items-center gap-2 md:flex">
          <ThemeToggle />
          <Button
            href="#download"
            className="h-9 px-4"
            onClick={(e) => {
              e?.preventDefault();
              goSlide(7);
            }}
          >
            <Download className="h-4 w-4" strokeWidth={2} />
            下载
          </Button>
        </div>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-lg text-fg md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="切换菜单"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <div
        className={`overflow-hidden transition-all duration-300 ease-out md:hidden ${
          open
            ? "max-h-96 opacity-100"
            : "max-h-0 opacity-0 pointer-events-none"
        }`}
      >
        <div className="border-t border-line-soft bg-bg/95 backdrop-blur-xl">
          <div className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-4">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  goSlide(link.index);
                  setOpen(false);
                }}
                className="rounded-lg px-3 py-2.5 text-sm text-muted transition-colors hover:bg-accent-soft hover:text-fg"
              >
                {link.label}
              </a>
            ))}
            <a
              href="https://www.peacedream.fun"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm text-muted transition-colors hover:bg-accent-soft hover:text-fg"
            >
              门户
            </a>
            <div className="mt-2 flex items-center justify-between gap-3">
              <ThemeToggle />
              <Button
                href="#download"
                onClick={(e) => {
                  e?.preventDefault();
                  goSlide(7);
                  setOpen(false);
                }}
                className="h-9 flex-1"
              >
                <Download className="h-4 w-4" strokeWidth={2} />
                下载
              </Button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
