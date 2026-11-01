"use client";

import { AlertTriangle, CheckCircle2, Info, XCircle } from "lucide-react";

interface AlertProps {
  type: "error" | "success" | "warning" | "info";
  message: string;
  className?: string;
}

const styles = {
  error: "bg-danger/10 border-danger/20 text-danger",
  success: "bg-success/10 border-success/20 text-success",
  warning: "bg-warning/10 border-warning/20 text-warning",
  info: "bg-brand-subtle border-brand-border text-brand-strong",
};

const iconMap = {
  error: XCircle,
  success: CheckCircle2,
  warning: AlertTriangle,
  info: Info,
};

export default function Alert({ type, message, className = "" }: AlertProps) {
  const Icon = iconMap[type];
  return (
    <div
      role="alert"
      className={[
        "flex items-start gap-2 rounded-lg border px-4 py-3 text-sm",
        styles[type],
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <Icon
        className="mt-0.5 h-4 w-4 shrink-0"
        strokeWidth={2}
        aria-hidden="true"
      />
      <span>{message}</span>
    </div>
  );
}
