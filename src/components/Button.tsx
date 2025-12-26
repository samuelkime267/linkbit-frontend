import { cn } from "@/lib/utils";
import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  // You can extend this with more props if needed
  children: React.ReactNode;
}

export default function Button({ children, className, ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        "w-full bg-sky-950 text-white py-2 px-4 rounded-sm hover:bg-sky-800 duration-300 transition-colors hover:cursor-pointer flex items-center justify-center gap-2 capitalize",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
