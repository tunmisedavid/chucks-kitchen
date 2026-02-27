"use client";

import { useEffect, useState } from "react";

interface TypingProps {
  as: React.ElementType;
  text: string;
  speed?: number;
  className?: string;
}

export default function AnimateText({ text, speed = 40, as: Component = "span", className }: TypingProps) {
  const [displayedText, setDisplayedText] = useState("");

  useEffect(() => {
    let index = 0;

    const interval = setInterval(() => {
      setDisplayedText(text.slice(0, index + 1));
      index++;

      if (index === text.length) {
        clearInterval(interval);
      }
    }, speed);

    return () => clearInterval(interval);
  }, [text, speed]);

  return <Component className={className}>{displayedText}</Component>;
}
