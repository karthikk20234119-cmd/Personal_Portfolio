import { useEffect, useRef } from "react";
import { useTheme } from "./ThemeProvider";

export function NeuralCore() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    const width = (canvas.width = 450);
    const height = (canvas.height = 450);

    const isDark = theme === "dark";

    interface Node3D {
      x: number;
      y: number;
      z: number;
      color: string;
      size: number;
    }

    const nodes: Node3D[] = [];
    const numNodes = 45;
    const radius = 145;

    // Distribute nodes evenly on a sphere using Fibonacci lattice
    for (let i = 0; i < numNodes; i++) {
      const phi = Math.acos(1 - (2 * i) / numNodes);
      const theta = Math.sqrt(numNodes * Math.PI) * phi;

      nodes.push({
        x: radius * Math.sin(phi) * Math.cos(theta),
        y: radius * Math.sin(phi) * Math.sin(theta),
        z: radius * Math.cos(phi),
        color: i % 2 === 0 ? "rgba(168, 85, 247, 0.7)" : "rgba(6, 182, 212, 0.7)",
        size: Math.random() * 2 + 2.2,
      });
    }

    let angleX = 0.002;
    let angleY = 0.003;

    const mouse = { targetX: 0, targetY: 0 };

    const mouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const clientX = e.clientX - rect.left - width / 2;
      const clientY = e.clientY - rect.top - height / 2;
      if (
        clientX > -width / 2 &&
        clientX < width / 2 &&
        clientY > -height / 2 &&
        clientY < height / 2
      ) {
        mouse.targetX = clientX * 0.0003;
        mouse.targetY = clientY * 0.0003;
      }
    };

    const mouseLeave = () => {
      mouse.targetX = 0;
      mouse.targetY = 0;
    };

    window.addEventListener("mousemove", mouseMove);
    canvas.addEventListener("mouseleave", mouseLeave);

    const focalLength = 300;

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // Damp mouse rotation velocity
      angleX += (mouse.targetY - angleX) * 0.05;
      angleY += (mouse.targetX - angleY) * 0.05;

      const curAngleX = angleX + 0.0012;
      const curAngleY = angleY + 0.0018;

      const cosX = Math.cos(curAngleX);
      const sinX = Math.sin(curAngleX);
      const cosY = Math.cos(curAngleY);
      const sinY = Math.sin(curAngleY);

      // Rotate nodes and store projected 2D coordinates
      const projectedNodes = nodes.map((node) => {
        // Rotate X
        const y1 = node.y * cosX - node.z * sinX;
        const z1 = node.z * cosX + node.y * sinX;

        // Rotate Y
        const x2 = node.x * cosY - z1 * sinY;
        const z2 = z1 * cosY + node.x * sinY;

        node.x = x2;
        node.y = y1;
        node.z = z2;

        const scale = focalLength / (focalLength + z2);
        const projX = x2 * scale + width / 2;
        const projY = y1 * scale + height / 2;

        return {
          x: projX,
          y: projY,
          z: z2,
          size: node.size * scale,
          color: node.color,
        };
      });

      // Painter's algorithm
      projectedNodes.sort((a, b) => b.z - a.z);

      // Central core pulse glow
      const time = Date.now() * 0.002;
      const pulseSize = 65 + Math.sin(time) * 6;
      const coreGradient = ctx.createRadialGradient(
        width / 2,
        height / 2,
        0,
        width / 2,
        height / 2,
        pulseSize,
      );

      if (isDark) {
        coreGradient.addColorStop(0, "rgba(168, 85, 247, 0.45)");
        coreGradient.addColorStop(0.3, "rgba(6, 182, 212, 0.18)");
        coreGradient.addColorStop(1, "rgba(0, 0, 0, 0)");
      } else {
        coreGradient.addColorStop(0, "rgba(99, 102, 241, 0.35)");
        coreGradient.addColorStop(0.4, "rgba(6, 182, 212, 0.1)");
        coreGradient.addColorStop(1, "rgba(0, 0, 0, 0)");
      }

      ctx.beginPath();
      ctx.arc(width / 2, height / 2, pulseSize, 0, Math.PI * 2);
      ctx.fillStyle = coreGradient;
      ctx.fill();

      // Connections based on distance in projected 2D coordinates
      for (let i = 0; i < projectedNodes.length; i++) {
        for (let j = i + 1; j < projectedNodes.length; j++) {
          const n1 = projectedNodes[i];
          const n2 = projectedNodes[j];

          const dx = n1.x - n2.x;
          const dy = n1.y - n2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 85) {
            ctx.beginPath();
            ctx.moveTo(n1.x, n1.y);
            ctx.lineTo(n2.x, n2.y);
            const alpha = (1 - dist / 85) * 0.3 * (1 - (n1.z + n2.z) / (2 * radius));
            ctx.strokeStyle = isDark
              ? `rgba(6, 182, 212, ${alpha * 0.3})`
              : `rgba(99, 102, 241, ${alpha * 0.2})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      // Draw Nodes
      projectedNodes.forEach((n) => {
        const alpha = 1 - (n.z + radius) / (2 * radius);
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.size, 0, Math.PI * 2);

        if (isDark) {
          ctx.fillStyle = n.color.replace("0.7", `${0.2 + alpha * 0.8}`);
          ctx.shadowBlur = 12;
          ctx.shadowColor = n.color;
        } else {
          ctx.fillStyle = "rgba(99, 102, 241, 0.85)";
          ctx.shadowBlur = 4;
          ctx.shadowColor = "rgba(99, 102, 241, 0.4)";
        }

        ctx.fill();
        ctx.shadowBlur = 0;
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("mousemove", mouseMove);
      canvas.removeEventListener("mouseleave", mouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, [theme]);

  return (
    <div className="relative flex items-center justify-center w-full max-w-[400px] aspect-square rounded-full">
      {/* Decorative outer rings */}
      <div className="absolute inset-0 rounded-full border border-accent/15 animate-[spin_40s_linear_infinite]" />
      <div className="absolute inset-8 rounded-full border border-dashed border-accent-secondary/25 animate-[spin_25s_linear_infinite_reverse]" />
      <div className="absolute inset-16 rounded-full border border-accent/10 animate-[spin_55s_linear_infinite]" />

      <canvas
        ref={canvasRef}
        className="w-full h-full max-w-full max-h-full cursor-crosshair drop-shadow-[0_0_35px_rgba(168,85,247,0.15)]"
      />
    </div>
  );
}
