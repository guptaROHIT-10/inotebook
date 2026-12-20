import React, { useEffect, useRef } from "react";

// --- Desktop Configuration Constants ---
const PARTICLE_COUNT = 110;
const PARTICLE_COLOR = "255, 182, 193"; // Light pink (RGB) for dynamic opacity
const MIN_RADIUS = 1.0;
const MAX_RADIUS = 2.0;
const MIN_SPEED = 0.8;  // Desktop fall speed (px per 60fps frame)
const MAX_SPEED = 1.0;
const MIN_OPACITY = 0.2;
const MAX_OPACITY = 0.65;
const WIND_DRIFT = 0.35;

// --- Mobile Configuration Constants (width < 768px) ---
const MOBILE_BREAKPOINT = 768;
const MOBILE_PARTICLE_COUNT = 45;
const MOBILE_MIN_SPEED = 0.7;
const MOBILE_MAX_SPEED = 1.0;
const MOBILE_WIND_DRIFT = 0.2;

// --- Cursor / Touch Interaction Constants ---
const INTERACTION_RADIUS = 160;
const POINTER_STRENGTH = 0.22;
const GLOBAL_BREEZE = 0.015;
const VELOCITY_DAMPING = 0.94;

const FlowerBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    // Respect user's reduced-motion preference
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches) return;

    let animationFrameId = null;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let isMobile = width < MOBILE_BREAKPOINT;
    let particles = [];
    let lastTime = 0;

    const pointer = {
      x: null,
      y: null,
      lastX: null,
      lastY: null,
      vx: 0,
      vy: 0,
      active: false,
    };

    const getConfig = () => ({
      count: isMobile ? MOBILE_PARTICLE_COUNT : PARTICLE_COUNT,
      minSpeed: isMobile ? MOBILE_MIN_SPEED : MIN_SPEED,
      maxSpeed: isMobile ? MOBILE_MAX_SPEED : MAX_SPEED,
      windDrift: isMobile ? MOBILE_WIND_DRIFT : WIND_DRIFT,
      interactionRadius: isMobile ? 120 : INTERACTION_RADIUS,
      pointerStrength: isMobile ? 0.16 : POINTER_STRENGTH,
    });

    const createParticle = (startRandomY = true) => {
      const cfg = getConfig();
      return {
        x: Math.random() * width,
        y: startRandomY ? Math.random() * height : -10,
        radius: MIN_RADIUS + Math.random() * (MAX_RADIUS - MIN_RADIUS),
        speed: cfg.minSpeed + Math.random() * (cfg.maxSpeed - cfg.minSpeed),
        opacity: MIN_OPACITY + Math.random() * (MAX_OPACITY - MIN_OPACITY),
        swayAmp: 0.3 + Math.random() * 0.7,
        swaySpeed: 0.015 + Math.random() * 0.025,
        swayOffset: Math.random() * Math.PI * 2,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.03,
        vx: 0,
        vy: 0,
      };
    };

    const initParticles = () => {
      const { count } = getConfig();
      particles = Array.from({ length: count }, () => createParticle(true));
    };

    const resizeCanvas = () => {
      const dpr = window.devicePixelRatio || 1;
      const prevIsMobile = isMobile;
      width = window.innerWidth;
      height = window.innerHeight;
      isMobile = width < MOBILE_BREAKPOINT;

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Re-init particles if crossing between mobile and desktop sizes
      if (prevIsMobile !== isMobile) {
        initParticles();
      }
    };

    const updatePointer = (x, y) => {
      if (pointer.lastX !== null && pointer.lastY !== null) {
        pointer.vx = Math.max(-25, Math.min(25, x - pointer.lastX));
        pointer.vy = Math.max(-25, Math.min(25, y - pointer.lastY));
      }
      pointer.x = x;
      pointer.y = y;
      pointer.lastX = x;
      pointer.lastY = y;
      pointer.active = true;
    };

    const handleMouseMove = (e) => updatePointer(e.clientX, e.clientY);

    const handleTouchMove = (e) => {
      if (e.touches && e.touches.length > 0) {
        updatePointer(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    const resetPointer = () => {
      pointer.active = false;
      pointer.lastX = null;
      pointer.lastY = null;
    };

    const drawTinyFlower = (p) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.fillStyle = `rgba(${PARTICLE_COLOR}, ${p.opacity})`;

      const petalDist = p.radius * 1.15;
      for (let i = 0; i < 5; i++) {
        const angle = (i * Math.PI * 2) / 5;
        ctx.beginPath();
        ctx.arc(
          Math.cos(angle) * petalDist,
          Math.sin(angle) * petalDist,
          p.radius,
          0,
          Math.PI * 2
        );
        ctx.fill();
      }

      ctx.fillStyle = `rgba(255, 240, 245, ${Math.min(p.opacity + 0.15, 0.8)})`;
      ctx.beginPath();
      ctx.arc(0, 0, p.radius * 0.55, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    };

    const updateAndDraw = (timestamp) => {
      if (document.hidden) {
        lastTime = 0;
        animationFrameId = requestAnimationFrame(updateAndDraw);
        return;
      }

      // Normalize movement to 60fps so 90Hz/120Hz phones aren't faster than laptops
      if (!lastTime) lastTime = timestamp;
      const dt = Math.min((timestamp - lastTime) / 16.667, 2);
      lastTime = timestamp;

      const cfg = getConfig();
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (pointer.active) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const dist = Math.hypot(dx, dy);

          if (dist < cfg.interactionRadius) {
            const influence = 1 - dist / cfg.interactionRadius;
            p.vx += pointer.vx * influence * cfg.pointerStrength;
            p.vy += pointer.vy * influence * cfg.pointerStrength;
            p.rotationSpeed += pointer.vx * 0.002 * influence;
          }

          p.vx += pointer.vx * GLOBAL_BREEZE;
          p.vy += pointer.vy * GLOBAL_BREEZE * 0.5;
        }

        p.x += p.vx * dt;
        p.y += p.vy * dt;
        const damp = Math.pow(VELOCITY_DAMPING, dt);
        p.vx *= damp;
        p.vy *= damp;

        p.rotationSpeed *= Math.pow(0.98, dt);
        if (Math.abs(p.rotationSpeed) < 0.015) {
          p.rotationSpeed += (p.rotationSpeed >= 0 ? 0.0005 : -0.0005) * dt;
        }

        p.swayOffset += p.swaySpeed * dt;
        p.y += p.speed * dt;
        p.x += (Math.sin(p.swayOffset) * p.swayAmp + cfg.windDrift) * dt;
        p.rotation += p.rotationSpeed * dt;

        const pad = p.radius * 4;
        if (p.y > height + pad) {
          p.y = -pad;
          p.x = Math.random() * width;
        } else if (p.y < -pad * 2) {
          p.y = height + pad;
          p.x = Math.random() * width;
        }
        if (p.x > width + pad) {
          p.x = -pad;
        } else if (p.x < -pad) {
          p.x = width + pad;
        }

        drawTinyFlower(p);
      }

      pointer.vx *= Math.pow(0.85, dt);
      pointer.vy *= Math.pow(0.85, dt);

      animationFrameId = requestAnimationFrame(updateAndDraw);
    };

    const handleVisibilityChange = () => {
      if (document.hidden && animationFrameId) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
        lastTime = 0;
      } else if (!document.hidden && !animationFrameId) {
        lastTime = 0;
        animationFrameId = requestAnimationFrame(updateAndDraw);
      }
    };

    resizeCanvas();
    initParticles();
    animationFrameId = requestAnimationFrame(updateAndDraw);

    window.addEventListener("resize", resizeCanvas);
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mouseleave", resetPointer);
    window.addEventListener("touchmove", handleTouchMove, { passive: true });
    window.addEventListener("touchend", resetPointer);
    window.addEventListener("touchcancel", resetPointer);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", resetPointer);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", resetPointer);
      window.removeEventListener("touchcancel", resetPointer);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        zIndex: 1050,
      }}
    />
  );
};

export default FlowerBackground;