// Copilot Prompt: Provide a reusable dark-mode aware button component with subtle variants.
"use client";

import { type ComponentPropsWithoutRef, forwardRef } from "react";
import { motion } from "framer-motion";

const baseStyles =
  "relative inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 disabled:cursor-not-allowed disabled:opacity-60";

const variantStyles: Record<string, string> = {
  primary:
    "bg-gradient-to-r from-cyan-500 via-sky-400 to-indigo-400 text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:from-cyan-400 hover:via-sky-300 hover:to-indigo-300",
  secondary:
    "bg-slate-800/80 text-slate-100 shadow-inner shadow-slate-900/40 hover:bg-slate-700/80 dark:bg-slate-800/80 dark:text-slate-100",
  ghost:
    "bg-transparent text-slate-200 hover:bg-slate-800/60 dark:text-slate-200 text-slate-600",
};

const sizeStyles: Record<string, string> = {
  md: "h-11 px-5 text-sm",
  sm: "h-9 px-4 text-xs",
};

type MotionButtonBaseProps = ComponentPropsWithoutRef<typeof motion.button>;

export interface ButtonProps extends MotionButtonBaseProps {
  variant?: keyof typeof variantStyles;
  size?: keyof typeof sizeStyles;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = "", variant = "primary", size = "md", type = "button", ...props }, ref) => {
    const composed = `${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`.trim();
    const hoverMotion = props.disabled ? undefined : { scale: 1.02 };

    return (
      <motion.button
        ref={ref}
        type={type}
        className={composed}
        whileHover={hoverMotion}
        whileTap={props.disabled ? undefined : { scale: 0.97 }}
        transition={{ type: "spring", stiffness: 380, damping: 24 }}
        {...props}
      />
    );
  },
);

Button.displayName = "Button";
