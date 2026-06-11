import { useEffect, useRef } from "react";
import * as THREE from "three";
import { useTheme } from "./ThemeProvider";

export function ThreeHeroBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { theme } = useTheme();

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || 700;

    // Scene
    const scene = new THREE.Scene();

    // Camera
    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 100);
    camera.position.z = 8.5;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.45);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0x06b6d4, 2.5, 50);
    pointLight.position.set(3, 3, 5);
    scene.add(pointLight);

    const pointLightPurple = new THREE.PointLight(0x8b5cf6, 2, 50);
    pointLightPurple.position.set(-3, -3, 3);
    scene.add(pointLightPurple);

    const isDark = theme === "dark";
    const coreColor1 = new THREE.Color(0x8b5cf6); // Neon Purple
    const coreColor2 = new THREE.Color(0x06b6d4); // Electric Cyan
    const ringColor1 = new THREE.Color(0xec4899); // Galaxy Pink
    const ringColor2 = new THREE.Color(0x3b82f6); // Aurora Blue

    // 1. Core Sphere Particles Geometry
    const coreCount = 450;
    const coreGeometry = new THREE.BufferGeometry();
    const corePositions = new Float32Array(coreCount * 3);
    const coreColors = new Float32Array(coreCount * 3);

    // Distribute points on a sphere using Fibonacci spiral
    for (let i = 0; i < coreCount; i++) {
      const k = i + 0.5;
      const phi = Math.acos(1 - (2 * k) / coreCount);
      const theta = Math.PI * (1 + Math.sqrt(5)) * k;

      const r = 2.4; // core radius
      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.sin(phi) * Math.sin(theta);
      const z = r * Math.cos(phi);

      corePositions[i * 3] = x;
      corePositions[i * 3 + 1] = y;
      corePositions[i * 3 + 2] = z;

      // Mix colors for core (Purple to Cyan)
      const mixRatio = Math.random();
      const blended = coreColor1.clone().lerp(coreColor2, mixRatio);
      coreColors[i * 3] = blended.r;
      coreColors[i * 3 + 1] = blended.g;
      coreColors[i * 3 + 2] = blended.b;
    }

    coreGeometry.setAttribute("position", new THREE.BufferAttribute(corePositions, 3));
    coreGeometry.setAttribute("color", new THREE.BufferAttribute(coreColors, 3));

    // Circular Particle Texture
    const canvas = document.createElement("canvas");
    canvas.width = 16;
    canvas.height = 16;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      const grad = ctx.createRadialGradient(8, 8, 0, 8, 8, 8);
      grad.addColorStop(0, "rgba(255, 255, 255, 1)");
      grad.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 16, 16);
    }
    const texture = new THREE.CanvasTexture(canvas);

    // Core Points Material
    const coreMaterial = new THREE.PointsMaterial({
      size: 0.14,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      map: texture,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const corePoints = new THREE.Points(coreGeometry, coreMaterial);
    scene.add(corePoints);

    // 2. Tilted Outer Galaxy Ring Particles Geometry
    const ringCount = 350;
    const ringGeometry = new THREE.BufferGeometry();
    const ringPositions = new Float32Array(ringCount * 3);
    const ringColors = new Float32Array(ringCount * 3);

    for (let i = 0; i < ringCount; i++) {
      const theta = (i / ringCount) * Math.PI * 2 + Math.random() * 0.05;
      const innerRadius = 3.6;
      const outerRadius = 5.2;
      const r = innerRadius + Math.random() * (outerRadius - innerRadius);

      // Flat Ring coordinates (in X-Z plane, with slight vertical noise)
      const x = r * Math.cos(theta);
      const y = (Math.random() - 0.5) * 0.22;
      const z = r * Math.sin(theta);

      ringPositions[i * 3] = x;
      ringPositions[i * 3 + 1] = y;
      ringPositions[i * 3 + 2] = z;

      // Mix colors for ring (Pink to Blue)
      const mixRatio = Math.random();
      const blended = ringColor1.clone().lerp(ringColor2, mixRatio);
      ringColors[i * 3] = blended.r;
      ringColors[i * 3 + 1] = blended.g;
      ringColors[i * 3 + 2] = blended.b;
    }

    ringGeometry.setAttribute("position", new THREE.BufferAttribute(ringPositions, 3));
    ringGeometry.setAttribute("color", new THREE.BufferAttribute(ringColors, 3));

    // Ring Points Material
    const ringMaterial = new THREE.PointsMaterial({
      size: 0.1,
      vertexColors: true,
      transparent: true,
      opacity: 0.65,
      map: texture,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const ringPoints = new THREE.Points(ringGeometry, ringMaterial);
    // Tilt the outer ring on X and Z axes
    ringPoints.rotation.x = Math.PI / 4.5;
    ringPoints.rotation.y = Math.PI / 10;
    scene.add(ringPoints);

    // 3. Connect close core particles with network lines
    const lineMaterial = new THREE.LineBasicMaterial({
      color: 0x06b6d4,
      transparent: true,
      opacity: 0.14,
      blending: THREE.AdditiveBlending,
    });

    const linePositions: number[] = [];
    const pos = corePositions;
    for (let i = 0; i < coreCount; i++) {
      for (let j = i + 1; j < coreCount; j++) {
        const dx = pos[i * 3] - pos[j * 3];
        const dy = pos[i * 3 + 1] - pos[j * 3 + 1];
        const dz = pos[i * 3 + 2] - pos[j * 3 + 2];
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

        if (dist < 0.8) {
          linePositions.push(pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]);
          linePositions.push(pos[j * 3], pos[j * 3 + 1], pos[j * 3 + 2]);
        }
      }
    }

    const lineGeometry = new THREE.BufferGeometry();
    lineGeometry.setAttribute("position", new THREE.Float32BufferAttribute(linePositions, 3));
    const lines = new THREE.LineSegments(lineGeometry, lineMaterial);
    scene.add(lines);

    // Mouse drag controls for rotation
    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };

    const onMouseMove = (event: MouseEvent) => {
      mouse.targetX = (event.clientX / window.innerWidth - 0.5) * 2;
      mouse.targetY = -(event.clientY / window.innerHeight - 0.5) * 2;
    };

    window.addEventListener("mousemove", onMouseMove);

    // Resize window
    const onResize = () => {
      if (!containerRef.current) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || 700;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    // Animation Loop
    let animationId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      const elapsedTime = clock.getElapsedTime();

      // Rotate sphere core
      corePoints.rotation.y = elapsedTime * 0.055;
      corePoints.rotation.x = elapsedTime * 0.022;
      lines.rotation.y = elapsedTime * 0.055;
      lines.rotation.x = elapsedTime * 0.022;

      // Orbiting rings counter-rotation
      ringPoints.rotation.z = -elapsedTime * 0.075;

      // Breathe effect for points (pulsating scale)
      const scaleValue = 1.0 + Math.sin(elapsedTime * 1.5) * 0.04;
      corePoints.scale.set(scaleValue, scaleValue, scaleValue);
      lines.scale.set(scaleValue, scaleValue, scaleValue);

      // Mouse drag inertia
      mouse.x += (mouse.targetX - mouse.x) * 0.045;
      mouse.y += (mouse.targetY - mouse.y) * 0.045;

      corePoints.rotation.y += mouse.x * 0.35;
      corePoints.rotation.x -= mouse.y * 0.35;
      lines.rotation.y += mouse.x * 0.35;
      lines.rotation.x -= mouse.y * 0.35;

      // Tilt ring slightly with mouse
      ringPoints.rotation.x = Math.PI / 4.5 + mouse.y * 0.15;
      ringPoints.rotation.y = Math.PI / 10 + mouse.x * 0.15;

      renderer.render(scene, camera);
      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(animationId);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      coreGeometry.dispose();
      coreMaterial.dispose();
      ringGeometry.dispose();
      ringMaterial.dispose();
      lineGeometry.dispose();
      lineMaterial.dispose();
      renderer.dispose();
    };
  }, [theme]);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 z-0 pointer-events-none overflow-hidden opacity-60 dark:opacity-85"
      style={{ mixBlendMode: "screen" }}
    />
  );
}
