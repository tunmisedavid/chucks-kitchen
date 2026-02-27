"use client";

import { motion, Variants } from "framer-motion";

type VariantType = keyof typeof AnimatedVariants;
type HoverType = keyof typeof hoverEffects;
// type TapType = keyof typeof tapEffects;

interface AnimatedCompProps {
  children: React.ReactNode;
  variant?: VariantType;
  hover?: HoverType;
  // tap?: TapType;
  duration?: number;
  delay?: number;
  className?: string;
  once?: boolean;
}

const AnimatedVariants:Record<string, Variants> = {
  fade: {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  },
  slideUpBlur: {
    hidden: { opacity: 0, y: 200, filter: "blur(10px)" },
    visible: { opacity: 1, y: 0, filter: "blur(0px)" },
  },
  zoomIn: {
    hidden: { opacity: 0, scale: 0, filter: "blur(20px)" },
    visible: { opacity: 1, scale: 1 ,filter: "blur(0px)"},
  },
  blurIn: {
    hidden: { opacity: 0, filter: "blur(30px)" },
    visible: { opacity: 1, filter: "blur(0px)" },
  }
};

const hoverEffects = {
  grow: { scale: 1.05 },
  shrink: { scale: 0.95 },
  rotate: { rotate: 10 },
  tilt: { rotateZ: 2 },
  none: {},
};

// const tapEffects = {
//   pressIn: { scale: 0.95 },
//   bounce: { scale: 1.1 },
//   none: {},
// };

export default function AnimatedComp({
  children,
  variant = "fade",
  hover = "none",
  // tap = "none",
  duration = 0.6,
  delay = 0,
  className = "z-20",
  once = true,
}: AnimatedCompProps) {
  return (
    <section>
      <motion.div
        className={className}
        variants={AnimatedVariants[variant] || AnimatedVariants.fade}
        whileHover={hoverEffects[hover]}
        // whileTap={tapEffects[tap]}
        initial="hidden"
        whileInView="visible"
        viewport={{ once, amount: 0.2 }}
        transition={{ type: "tween", duration, delay }}
      >
        {children}
      </motion.div>
    </section>
  );
}
