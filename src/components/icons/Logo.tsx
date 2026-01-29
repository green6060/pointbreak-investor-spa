import type React from "react";

interface LogoProps {
  iconOnly?: boolean;
  size?: "sm" | "default" | "lg";
  className?: string;
}

export function Logo({
  iconOnly = false,
  size = "default",
  className = "",
}: LogoProps) {
  const sizeClasses = {
    sm: "h-6",
    default: "h-8",
    lg: "h-10",
  };

  const textSizeClasses = {
    sm: "text-lg",
    default: "text-xl",
    lg: "text-2xl",
  };

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {/* Logo Icon - Simple wave/break symbol */}
      <svg
        className={sizeClasses[size]}
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="16" cy="16" r="15" className="fill-primary" />
        <path
          d="M8 16C10 12 12 14 14 12C16 10 18 14 20 12C22 10 24 14 24 16"
          className="stroke-primary-foreground"
          strokeWidth="2.5"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M8 20C10 16 12 18 14 16C16 14 18 18 20 16C22 14 24 18 24 20"
          className="stroke-primary-foreground"
          strokeWidth="2.5"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
      {!iconOnly && (
        <span className={`font-bold ${textSizeClasses[size]} text-foreground`}>
          PointBreak
        </span>
      )}
    </div>
  );
}
