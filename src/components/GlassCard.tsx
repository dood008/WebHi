import { motion, type HTMLMotionProps } from "framer-motion";
import { forwardRef, type ReactNode, useRef, useState, useCallback } from "react";

interface GlassCardProps extends Omit<HTMLMotionProps<"div">, "children"> {
  children?: ReactNode;
  hover?: boolean;
  glow?: boolean;
  glowColor?: string;
  tilt?: boolean;
  depth?: "light" | "medium" | "heavy";
}

const GlassCard = forwardRef<HTMLDivElement, GlassCardProps>(
  ({ children, className = "", hover = true, glow = false, glowColor, tilt = false, depth = "light", ...props }, ref) => {
    const innerRef = useRef<HTMLDivElement>(null);
    const [tiltStyle, setTiltStyle] = useState({ rotateX: 0, rotateY: 0 });
    const [glowPos, setGlowPos] = useState({ x: 50, y: 50 });

    const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
      if (!tilt && !hover) return;
      const el = innerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;

      if (tilt) {
        setTiltStyle({
          rotateX: (y - 0.5) * -6,
          rotateY: (x - 0.5) * 6,
        });
      }
      setGlowPos({ x: x * 100, y: y * 100 });
    }, [tilt, hover]);

    const handleMouseLeave = useCallback(() => {
      setTiltStyle({ rotateX: 0, rotateY: 0 });
      setGlowPos({ x: 50, y: 50 });
    }, []);

    const depthClasses = {
      light: "bg-white/[0.03] backdrop-blur-xl border-white/[0.06]",
      medium: "bg-white/[0.05] backdrop-blur-2xl border-white/[0.08]",
      heavy: "bg-white/[0.07] backdrop-blur-3xl border-white/[0.10]",
    };

    return (
      <motion.div
        ref={(node) => {
          (innerRef as React.MutableRefObject<HTMLDivElement | null>).current = node;
          if (typeof ref === "function") ref(node);
          else if (ref) (ref as React.MutableRefObject<HTMLDivElement | null>).current = node;
        }}
        className={`
          relative rounded-2xl overflow-hidden
          ${depthClasses[depth]}
          border
          shadow-[0_8px_32px_rgba(0,0,0,0.3)]
          transition-[border-color,box-shadow] duration-300 ease-out
          ${hover ? "cursor-pointer" : ""}
          ${glow ? "shadow-[0_0_40px_rgba(16,185,129,0.05)]" : ""}
          ${className}
        `}
        style={tilt ? { perspective: 800, transformStyle: "preserve-3d" } : undefined}
        animate={tilt ? tiltStyle : undefined}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        {...(hover
          ? {
              whileHover: {
                y: -4,
                borderColor: "rgba(255, 255, 255, 0.14)",
                boxShadow: glowColor
                  ? `0 8px 40px ${glowColor}, 0 0 0 1px rgba(255,255,255,0.06)`
                  : "0 8px 40px rgba(16, 185, 129, 0.06), 0 0 60px rgba(16, 185, 129, 0.02), 0 0 0 1px rgba(255,255,255,0.06)",
                transition: {
                  type: "spring",
                  mass: 0.4,
                  stiffness: 300,
                  damping: 28,
                },
              },
              whileTap: {
                scale: 0.98,
                transition: {
                  type: "spring",
                  mass: 0.4,
                  stiffness: 300,
                  damping: 28,
                },
              },
            }
          : {})}
        {...props}
      >
        {/* Glass inner highlight - top edge light refraction */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/[0.05] via-transparent to-transparent pointer-events-none rounded-2xl" />
        {/* Diagonal glass shine */}
        <div className="absolute inset-0 bg-glass-shine pointer-events-none rounded-2xl opacity-60" />
        {/* Mouse-following glow */}
        {hover && (
          <div
            className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            style={{
              background: `radial-gradient(circle at ${glowPos.x}% ${glowPos.y}%, ${glowColor || "rgba(16,185,129,0.06)"} 0%, transparent 60%)`,
            }}
          />
        )}
        {/* Subtle shimmer effect */}
        <div className="absolute inset-0 glass-shimmer pointer-events-none opacity-20" />
        {/* Frost overlay */}
        <div className="absolute inset-0 pointer-events-none rounded-2xl glass-frost" />
        <div className="relative z-10">{children}</div>
      </motion.div>
    );
  }
);

GlassCard.displayName = "GlassCard";
export default GlassCard;
