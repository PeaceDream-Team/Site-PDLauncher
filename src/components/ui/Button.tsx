import Link from "next/link";

type Variant = "primary" | "ghost";

interface ButtonProps {
  href?: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
  onClick?: (e?: React.MouseEvent<HTMLElement>) => void;
}

export default function Button({
  href,
  children,
  variant = "primary",
  className = "",
  onClick,
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg";
  const variants: Record<Variant, string> = {
    primary:
      "bg-accent text-white hover:bg-accent-2 shadow-[0_8px_32px_rgba(59,130,246,0.35)]",
    ghost:
      "border border-line text-fg hover:border-accent hover:text-accent hover:bg-accent-soft",
  };
  const cls = `${base} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={cls} onClick={onClick}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" className={cls} onClick={onClick}>
      {children}
    </button>
  );
}
