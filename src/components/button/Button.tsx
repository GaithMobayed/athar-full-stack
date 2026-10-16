import { MouseEventHandler } from "react";

const styles = {
  btn: "cursor-pointer font-semibold rounded-lg px-5 py-2 transition-colors duration-200 text-sm",
  primary:
    "bg-[var(--color-athar-primary)] text-white hover:bg-[var(--color-athar-hover)]",
  secondary:
    "border border-[var(--color-athar-primary)] text-[var(--color-athar-primary)] hover:bg-[var(--color-athar-primary)] hover:text-white",
};

type Props = {
  type: "primary" | "secondary";
  children: React.ReactNode;
  href?: string;
  onClick?: MouseEventHandler<HTMLButtonElement>;
};

export default function Button({ type, children, href, onClick }: Props) {
  const className = `${styles.btn} ${styles[type]}`;

  if (href) {
    return (
      <a href={href} className={className}>
        {children}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={className}>
      {children}
    </button>
  );
}
