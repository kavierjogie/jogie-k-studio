import type { ComponentProps, ReactNode } from "react";

const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(" ");

/** KJ monogram — same mark as the personal portfolio, so both brands match. */
export function Mark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinejoin="miter"
      className={cx("shrink-0 text-cyan", className)}
    >
      <path d="M3 3v18" />
      <path d="M3 12 12.5 3H21v12.5A5.5 5.5 0 0 1 15.5 21h-3L3 12" />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="inline-flex items-center gap-2.5">
      <Mark />
      <span className="flex items-baseline gap-2 leading-none">
        <span className="font-display text-lg font-semibold tracking-tight">
          Jogie<span className="text-cyan">.</span>K
        </span>
        <span className="font-mono text-[0.65rem] tracking-[0.3em] text-fg-2">STUDIO</span>
      </span>
    </span>
  );
}

type BtnProps = ComponentProps<"a"> & { variant?: "primary" | "ghost" | "whatsapp" };

export function Button({ variant = "primary", className, ...props }: BtnProps) {
  return (
    <a
      {...props}
      className={cx(
        "chamfer group inline-flex items-center justify-center gap-2 px-6 py-3.5 font-display text-sm font-semibold transition-colors duration-200",
        variant === "primary" && "bg-cyan text-ink hover:bg-teal",
        variant === "ghost" && "border border-cyan/40 text-cyan hover:bg-cyan/10",
        variant === "whatsapp" && "bg-whatsapp text-ink hover:brightness-110",
        className,
      )}
    />
  );
}

export function SectionHeader({
  index,
  label,
  title,
  children,
}: {
  index: string;
  label: string;
  title: ReactNode;
  children?: ReactNode;
}) {
  return (
    <header className="reveal mb-12 max-w-3xl md:mb-16">
      <p className="label mb-4">
        <span className="text-fg-3">{index} /</span> {label}
      </p>
      <h2 className="font-display text-3xl font-bold leading-[1.1] tracking-tight text-balance sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {children && <p className="mt-5 text-lg leading-relaxed text-fg-2">{children}</p>}
    </header>
  );
}

export function Section({ id, className, children }: { id: string; className?: string; children: ReactNode }) {
  return (
    <section id={id} className={cx("relative px-5 py-24 sm:px-8 md:py-32", className)}>
      <div className="mx-auto max-w-7xl">{children}</div>
    </section>
  );
}

// Brand icons (Lucide no longer ships logos).
export function GithubIcon({ size = 16 }: { size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.36-3.87-1.36-.53-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  );
}

export function InstagramIcon({ size = 16 }: { size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
    </svg>
  );
}
