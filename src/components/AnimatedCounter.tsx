"use client";

import { useRef } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useTransform,
  animate,
} from "framer-motion";
import { useEffect } from "react";

interface AnimatedCounterProps {
  end: number;
  suffix?: string;
  label: string;
  placeholder?: boolean;
  duration?: number;
}

export default function AnimatedCounter({
  end,
  suffix = "",
  label,
  placeholder = false,
  duration = 2,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));

  useEffect(() => {
    if (isInView) {
      const controls = animate(count, end, {
        duration,
        ease: "easeOut",
      });
      return () => controls.stop();
    }
  }, [isInView, count, end, duration]);

  return (
    <div ref={ref} className="text-center">
      <div className="text-4xl md:text-5xl font-bold text-primary mb-1">
        <motion.span>{rounded}</motion.span>
        {suffix}
      </div>
      <div className="text-sm md:text-base text-gray-600">{label}</div>
      {placeholder && (
        <div className="text-xs text-gray-400 mt-1 italic">
          placeholder until launch
        </div>
      )}
    </div>
  );
}
