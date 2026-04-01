import { memo } from "react";

const orbs = [
  {
    color: "rgba(16, 185, 129, 0.10)",
    size: "w-[500px] h-[500px]",
    position: "top-[-10%] right-[-8%]",
    animClass: "animate-float-slow",
  },
  {
    color: "rgba(139, 92, 246, 0.08)",
    size: "w-[400px] h-[400px]",
    position: "bottom-[5%] left-[-6%]",
    animClass: "animate-float",
  },
  {
    color: "rgba(244, 63, 94, 0.05)",
    size: "w-[350px] h-[350px]",
    position: "top-[35%] right-[15%]",
    animClass: "animate-float-slow",
  },
  {
    color: "rgba(20, 184, 166, 0.06)",
    size: "w-[300px] h-[300px]",
    position: "top-[60%] left-[20%]",
    animClass: "animate-float",
  },
];

function GlowOrbs() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 0 }}>
      {orbs.map((orb, i) => (
        <div
          key={i}
          className={`absolute ${orb.size} ${orb.position} ${orb.animClass} rounded-full gpu-accelerate`}
          style={{
            background: `radial-gradient(circle, ${orb.color} 0%, transparent 70%)`,
            filter: "blur(70px)",
            animationDelay: `${i * 2}s`,
          }}
        />
      ))}
    </div>
  );
}

export default memo(GlowOrbs);
