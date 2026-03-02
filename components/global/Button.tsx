"use client";

import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";

const Button = ({
  className,
  text,
  children,
  page,
}: {
  className?: string;
  text?: string;
  children?: React.ReactNode;
  page?: string;
}) => {
  const router = useRouter();

  return (
    <button
        onClick={(e) => {
          e.preventDefault();
          page ? router.push(page) : "";
        }}
        className={cn(
          "  h-12 text-base cursor-pointer w-full font-semibold font-inter text-white bg-primary-orange rounded-lg flex items-center justify-center gap-3",
          className,
        )}
      >
        {text || children}
      </button>
  );
};

export default Button;
