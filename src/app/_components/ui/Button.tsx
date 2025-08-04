import Link from "next/link";

interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  size?: "sm" | "md" | "lg";
  onClick?: () => void;
  className?: string;
}

export default function Button({
  children,
  href,
  size = "md",
  onClick,
  className = "",
}: ButtonProps) {
  const styles = {
    base: "inline-flex items-center justify-center font-medium rounded-lg transition-colors bg-green-600 hover:bg-green-700 text-white",
    sizes: {
      sm: "px-3 py-2 text-sm",
      md: "px-4 py-2 text-sm",
      lg: "px-6 py-3 text-base",
    },
  };

  const classes = `${styles.base} ${styles.sizes[size]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button onClick={onClick} className={classes}>
      {children}
    </button>
  );
}
