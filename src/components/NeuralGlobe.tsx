import { useEffect, useRef, useState } from "react";
import { useTheme } from "./ThemeProvider";

interface Point3D {
  x: number;
  y: number;
  z: number;
}

export function NeuralGlobe() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = (canvas.width = 300);
    const height = (canvas.height = 300);
    const isDark = theme === "dark";

    const radius = 95;
    const numPoints = 90;
    const points: Point3D[] = [];

    // Distribute points evenly on sphere
    for (let i = 0; i < numPoints; i++) {
      const phi = Math.acos(-1 + (2 * i) / numPoints);
      const theta = Math.sqrt(numPoints * Math.PI) * phi;
      points.push({
        x: radius * Math.sin(phi) * Math.cos(theta),
        y: radius * Math.sin(phi) * Math.sin(theta),
        z: radius * Math.cos(phi),
      });
    }

    let rx = 0;
    let ry = 0;
    let vx = 0.003;
    let vy = 0.004;

    let dragStart = { x: 0, y: 0 };
    let dragVelocity = { x: 0, y: 0 };
    let currentDragging = false;

    const onMouseDown = (e: MouseEvent) => {
      currentDragging = true;
      setIsDragging(true);
      dragStart = { x: e.clientX, y: e.clientY };
    };

    const onMouseMove = (e: MouseEvent) => {
      if (!currentDragging) return;
      const dx = e.clientX - dragStart.x;
      const dy = e.clientY - dragStart.y;
      dragVelocity = { x: dx * 0.005, y: dy * 0.005 };
      dragStart = { x: e.clientX, y: e.clientY };
    };

    const onMouseUp = () => {
      currentDragging = false;
      setIsDragging(false);
      vx = dragVelocity.x;
      vy = dragVelocity.y;
    };

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 0) return;
      currentDragging = true;
      setIsDragging(true);
      dragStart = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    };

    const onTouchMove = (e: TouchEvent) => {
      if (!currentDragging || e.touches.length === 0) return;
      const dx = e.touches[0].clientX - dragStart.x;
      const dy = e.touches[0].clientY - dragStart.y;
      dragVelocity = { x: dx * 0.006, y: dy * 0.006 };
      dragStart = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    };

    canvas.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);

    canvas.addEventListener("touchstart", onTouchStart);
    window.addEventListener("touchmove", onTouchMove);
    window.addEventListener("touchend", onMouseUp);

    let animationFrameId: number;

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      if (!currentDragging) {
        vx *= 0.97;
        vy *= 0.97;
        const speed = Math.sqrt(vx * vx + vy * vy);
        if (speed < 0.001) {
          vx = 0.001;
          vy = 0.0015;
        }
      } else {
        vx = dragVelocity.x;
        vy = dragVelocity.y;
      }

      rx += vy;
      ry += vx;

      const cosX = Math.cos(rx);
      const sinX = Math.sin(rx);
      const cosY = Math.cos(ry);
      const sinY = Math.sin(ry);

      const projected = points.map((p) => {
        // Rotate Y
        const x1 = p.x * cosY - p.z * sinY;
        const z1 = p.z * cosY + p.x * sinY;

        // Rotate X
        const y2 = p.y * cosX - z1 * sinX;
        const z2 = z1 * cosX + p.y * sinX;

        const scale = 230 / (230 + z2);
        const projX = x1 * scale + width / 2;
        const projY = y2 * scale + height / 2;

        return { x: projX, y: projY, z: z2, scale };
      });

      const sorted = [...projected].sort((a, b) => b.z - a.z);

      // Connection lines
      for (let i = 0; i < projected.length; i++) {
        for (let j = i + 1; j < projected.length; j++) {
          const p1 = projected[i];
          const p2 = projected[j];

          const originalDistance = Math.sqrt(
            Math.pow(points[i].x - points[j].x, 2) +
              Math.pow(points[i].y - points[j].y, 2) +
              Math.pow(points[i].z - points[j].z, 2),
          );

          if (originalDistance < 45) {
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            const opacityMultiplier = 1 - (p1.z + p2.z) / (2 * radius);
            const alpha = opacityMultiplier * 0.15;
            ctx.strokeStyle = isDark
              ? `rgba(6, 182, 212, ${alpha * 0.45})`
              : `rgba(99, 102, 241, ${alpha * 0.35})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      // Draw nodes
      sorted.forEach((p) => {
        const opacity = 1 - (p.z + radius) / (2 * radius);
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.5 * p.scale, 0, Math.PI * 2);

        if (isDark) {
          ctx.fillStyle = `rgba(168, 85, 247, ${0.15 + opacity * 0.85})`;
        } else {
          ctx.fillStyle = `rgba(99, 102, 241, ${0.15 + opacity * 0.85})`;
        }
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      canvas.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);

      canvas.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onMouseUp);

      cancelAnimationFrame(animationFrameId);
    };
  }, [theme]);

  return (
    <div className="flex flex-col items-center justify-center p-4">
      <div className="relative cursor-grab active:cursor-grabbing select-none">
        <div className="absolute inset-10 rounded-full bg-accent/10 blur-2xl pointer-events-none" />
        <canvas
          ref={canvasRef}
          className="w-[280px] h-[280px] max-w-full drop-shadow-[0_0_24px_rgba(6,182,212,0.1)] transition-transform duration-300"
          style={{ transform: isDragging ? "scale(1.02)" : "scale(1)" }}
        />
      </div>
      <span className="font-mono text-[9px] text-muted-foreground uppercase tracking-widest mt-2 select-none pointer-events-none animate-pulse">
        Drag to spin automation network
      </span>
    </div>
  );
}
