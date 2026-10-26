import type { LucideIcon } from "lucide-react";

interface ComingSoonPageProps {
  title: string;
  description: string;
  icon: LucideIcon;
}

export default function ComingSoonPage({
  title,
  description,
  icon,
}: ComingSoonPageProps) {
  const Icon = icon;

  return (
    <div className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-center justify-center rounded-2xl border border-line bg-surface px-6 py-12 text-center shadow-card">
      <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-subtle">
        <Icon
          aria-hidden="true"
          className="h-7 w-7 text-brand-strong"
          strokeWidth={1.5}
        />
      </span>
      <h1 className="mt-5 text-2xl font-extrabold text-ink">{title}</h1>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-body">
        {description}
      </p>
      <span className="mt-6 rounded-full bg-canvas px-4 py-2 text-xs font-semibold text-muted">
        قريباً
      </span>
    </div>
  );
}
