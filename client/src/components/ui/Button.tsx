import { ReactNode } from "react";
import clsx from "clsx";

interface ButtonProps {
  children: ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
}

const Button = ({
  children,
  variant = "primary",
  className,
  onClick,
  type = "button",
}: ButtonProps) => {
  return (
    <button
      type={type}
      onClick={onClick}
      className={clsx(
        "rounded-xl px-7 py-4 font-semibold transition-all duration-300",

        variant === "primary" &&
          "bg-blue-700 text-white hover:bg-blue-800",

        variant === "secondary" &&
          "border border-gray-300 bg-white hover:bg-gray-100",

        className
      )}
    >
      {children}
    </button>
  );
};

export default Button;