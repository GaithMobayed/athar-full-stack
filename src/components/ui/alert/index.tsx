"use client";

interface AlertProps {
  type: "error" | "success" | "warning" | "info";
  message: string;
  className?: string;
}

const styles = {
  error:   "bg-red-50 border-red-300 text-red-800",
  success: "bg-emerald-50 border-emerald-300 text-emerald-800",
  warning: "bg-amber-50 border-amber-300 text-amber-800",
  info:    "bg-blue-50 border-blue-300 text-blue-800",
};

const icons = {
  error:   "✕",
  success: "✓",
  warning: "⚠",
  info:    "ℹ",
};

export default function Alert({ type, message, className = "" }: AlertProps) {
  return (
    <div
      role="alert"
      className={[
        "flex items-start gap-2 rounded-lg border px-4 py-3 text-sm",
        styles[type],
        className,
      ].join(" ")}
    >
      <span className="mt-0.5 shrink-0 font-bold" aria-hidden="true">
        {icons[type]}
      </span>
      <span>{message}</span>
    </div>
  );
}
