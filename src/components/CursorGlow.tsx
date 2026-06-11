import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

interface Spark {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
}

export function CursorGlow() {
  const [enabled, setEnabled] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [clickActive, setClickActive] = useState(false);
  const [sparks, setSparks] = useState<Spark[]>([]);
  const sparkIdCounter = useRef(0);

  // Motion values for smooth trailing interpolation
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 30, stiffness: 220, mass: 0.6 };
  const springX = useSpring(cursorX, springConfig);
  const springY = useSpring(cursorY, springConfig);

  // Velocity tracking for stretch distortion
  const lastMousePos = useRef({ x: 0, y: 0 });
  const lastTime = useRef(Date.now());
  const velocity = useRef({ x: 0, y: 0 });
  const stretchWidth = useMotionValue(1);
  const stretchAngle = useMotionValue(0);

  const stretchWidthSpring = useSpring(stretchWidth, { damping: 25, stiffness: 180 });
  const stretchAngleSpring = useSpring(stretchAngle, { damping: 25, stiffness: 180 });

  useEffect(() => {
    // Only activate cursor if the device has a fine pointer (mouse)
    if (!window.matchMedia("(pointer: fine)").matches) return;
    setEnabled(true);

    const onMouseMove = (e: MouseEvent) => {
      const now = Date.now();
      const dt = Math.max(now - lastTime.current, 1); // Avoid division by zero

      const dx = e.clientX - lastMousePos.current.x;
      const dy = e.clientY - lastMousePos.current.y;

      // Calculate instantaneous velocity
      velocity.current = { x: dx / dt, y: dy / dt };
      const speed = Math.sqrt(velocity.current.x ** 2 + velocity.current.y ** 2);

      // Distort the outer ring based on speed
      const stretch = Math.min(1 + speed * 0.12, 1.8);
      const angle = Math.atan2(dy, dx) * (180 / Math.PI);

      if (speed > 0.1) {
        stretchWidth.set(stretch);
        stretchAngle.set(angle);
      } else {
        stretchWidth.set(1);
      }

      // Update positions
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);

      lastMousePos.current = { x: e.clientX, y: e.clientY };
      lastTime.current = now;

      // Spawn a micro spark with a small probability or interval to maintain smooth FPS
      if (Math.random() < 0.35) {
        const id = sparkIdCounter.current++;
        const angleOffset = Math.random() * Math.PI * 2;
        const sparkSpeed = Math.random() * 1.8 + 0.6;
        const newSpark: Spark = {
          id,
          x: e.clientX,
          y: e.clientY,
          vx: Math.cos(angleOffset) * sparkSpeed - velocity.current.x * 0.2,
          vy: Math.sin(angleOffset) * sparkSpeed - velocity.current.y * 0.2,
          size: Math.random() * 4 + 2,
          color: Math.random() > 0.6 
            ? "#8b5cf6" 
            : Math.random() > 0.5 
              ? "#06b6d4" 
              : "#ec4899", // Purple, Cyan, Pink
        };
        setSparks((prev) => [...prev.slice(-45), newSpark]); // Limit max sparks to 45
      }
    };

    // Track active interactions (hovering over buttons, links, etc.)
    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;

      const isInteractive =
        target.tagName === "A" ||
        target.tagName === "BUTTON" ||
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.closest("a") ||
        target.closest("button") ||
        target.closest(".cursor-pointer") ||
        target.getAttribute("role") === "button" ||
        target.closest(".interactive-card");

      setHovered(!!isInteractive);
    };

    // Burst stars on click
    const onMouseDown = (e: MouseEvent) => {
      setClickActive(true);
      const newSparksList: Spark[] = [];
      for (let k = 0; k < 12; k++) {
        const id = sparkIdCounter.current++;
        const angleOffset = (k / 12) * Math.PI * 2 + (Math.random() - 0.5) * 0.4;
        const sparkSpeed = Math.random() * 3.5 + 1.5;
        newSparksList.push({
          id,
          x: e.clientX,
          y: e.clientY,
          vx: Math.cos(angleOffset) * sparkSpeed,
          vy: Math.sin(angleOffset) * sparkSpeed,
          size: Math.random() * 4.5 + 2.5,
          color: k % 3 === 0 ? "#8b5cf6" : k % 3 === 1 ? "#06b6d4" : "#ec4899",
        });
      }
      setSparks((prev) => [...prev.slice(-30), ...newSparksList]);
    };
    const onMouseUp = () => setClickActive(false);

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseover", onMouseOver);
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup", onMouseUp);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseover", onMouseOver);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
    };
  }, [cursorX, cursorY, stretchWidth, stretchAngle]);

  // Particle update loop
  useEffect(() => {
    if (sparks.length === 0) return;

    let frameId: number;
    const updateSparks = () => {
      setSparks((prev) =>
        prev
          .map((s) => ({
            ...s,
            x: s.x + s.vx,
            y: s.y + s.vy,
            vx: s.vx * 0.96, // Deceleration
            vy: s.vy * 0.96,
            size: Math.max(s.size - 0.08, 0),
          }))
          .filter((s) => s.size > 0),
      );
      frameId = requestAnimationFrame(updateSparks);
    };

    frameId = requestAnimationFrame(updateSparks);
    return () => cancelAnimationFrame(frameId);
  }, [sparks]);

  if (!enabled) return null;

  return (
    <>
      {/* 1. Micro-Sparks Particle Trail */}
      <div className="fixed inset-0 z-[99999] pointer-events-none overflow-hidden select-none">
        {sparks.map((s) => (
          <div
            key={s.id}
            className="absolute rounded-full blur-[0.5px]"
            style={{
              left: s.x,
              top: s.y,
              width: s.size,
              height: s.size,
              backgroundColor: s.color,
              opacity: s.size / 5,
              transform: "translate(-50%, -50%)",
            }}
          />
        ))}
      </div>

      {/* 2. Outer Aura (Elastic Inertia Ring) */}
      <motion.div
        className="fixed z-[99998] pointer-events-none rounded-full border will-change-transform flex items-center justify-center"
        style={{
          x: springX,
          y: springY,
          width: hovered ? 72 : 40,
          height: hovered ? 72 : 40,
          borderColor: hovered ? "#06b6d4" : "rgba(139, 92, 246, 0.4)",
          backgroundColor: hovered ? "rgba(6, 182, 212, 0.06)" : "transparent",
          boxShadow: hovered ? "0 0 20px rgba(6, 182, 212, 0.3)" : "none",
          translateX: "-50%",
          translateY: "-50%",
          transformOrigin: "center center",
          scale: clickActive ? 0.85 : 1,
          rotate: stretchAngleSpring,
          scaleX: stretchWidthSpring,
        }}
        transition={{
          type: "spring",
          stiffness: 300,
          damping: 20,
        }}
      >
        {/* Subtle holographic target lines inside ring when hovering */}
        {hovered && (
          <div className="absolute inset-2 border border-dashed border-accent-secondary/20 rounded-full animate-[spin_10s_linear_infinite]" />
        )}
      </motion.div>

      {/* 3. Inner Core Point */}
      <motion.div
        className="fixed z-[99999] pointer-events-none rounded-full bg-cyan-400"
        style={{
          x: springX,
          y: springY,
          width: hovered ? 4 : 8,
          height: hovered ? 4 : 8,
          translateX: "-50%",
          translateY: "-50%",
          opacity: clickActive ? 0.5 : 1,
          boxShadow: "0 0 10px #06b6d4",
        }}
      />
    </>
  );
}
