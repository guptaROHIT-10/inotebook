import React, { useEffect, useRef } from "react";

// --- Easy Configuration Constants ---
const PARTICLE_COUNT = 110;
const PARTICLE_COLOR = "255, 182, 193"; // Light pink (RGB) for dynamic opacity
const MIN_RADIUS = 1.0; // Base petal radius in px (crisp & tiny)
const MAX_RADIUS = 2.0;
const MIN_SPEED = 0.5;  // Brisk downward fall (px/frame)
const MAX_SPEED = 1.0;
const MIN_OPACITY = 0.2;
const MAX_OPACITY = 0.65;
const WIND_DRIFT = 0.35; // Slight horizontal drift

// --- Cursor / Touch Interaction Constants ---
const INTERACTION_RADIUS = 160; // Distance (px) flowers react to your cursor/finger
const POINTER_STRENGTH = 0.22;  // How strongly flowers drift with your movement
const GLOBAL_BREEZE = 0.015;    // Subtle screen-wide wind nudge in move direction
const VELOCITY_DAMPING = 0.94;  // Smooth slowdown back to normal fall (0.9 - 0.98)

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
    let particles = [];

    // Tracks cursor / finger position and movement velocity
    const pointer = {
      x: null,
      y: null,
      lastX: null,
      lastY: null,
      vx: 0,
      vy: 0,
      active: false,
    };

    const createParticle = (startRandomY = true) => ({
      x: Math.random() * width,
      y: startRandomY ? Math.random() * height : -10,
      radius: MIN_RADIUS + Math.random() * (MAX_RADIUS - MIN_RADIUS),
      speed: MIN_SPEED + Math.random() * (MAX_SPEED - MIN_SPEED),
      opacity: MIN_OPACITY + Math.random() * (MAX_OPACITY - MIN_OPACITY),
      swayAmp: 0.3 + Math.random() * 0.7,
      swaySpeed: 0.015 + Math.random() * 0.025,
      swayOffset: Math.random() * Math.PI * 2,
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 0.03,
      vx: 0, // Extra horizontal velocity from cursor/touch
      vy: 0, // Extra vertical velocity from cursor/touch
    });

    const resizeCanvas = () => {
      const dpr = window.devicePixelRatio || 1;
      width = window.innerWidth;
      height = window.innerHeight;

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const initParticles = () => {
      particles = Array.from({ length: PARTICLE_COUNT }, () =>
        createParticle(true)
      );
    };

    const updatePointer = (x, y) => {
      if (pointer.lastX !== null && pointer.lastY !== null) {
        // Clamp velocity so very fast swipes stay smooth and graceful
        pointer.vx = Math.max(-25, Math.min(25, x - pointer.lastX));
        pointer.vy = Math.max(-25, Math.min(25, y - pointer.lastY));
      }
      pointer.x = x;
      pointer.y = y;
      pointer.lastX = x;
      pointer.lastY = y;
      pointer.active = true;
    };

    const handleMouseMove = (e) => {
      updatePointer(e.clientX, e.clientY);
    };

    const handleTouchMove = (e) => {
      if (e.touches && e.touches.length > 0) {
        const touch = e.touches[0];
        updatePointer(touch.clientX, touch.clientY);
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

      // 5 tiny petals arranged around the center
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

      // Subtle brighter center dot
      ctx.fillStyle = `rgba(255, 240, 245, ${Math.min(p.opacity + 0.15, 0.8)})`;
      ctx.beginPath();
      ctx.arc(0, 0, p.radius * 0.55, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    };

    const updateAndDraw = () => {
      if (document.hidden) {
        animationFrameId = requestAnimationFrame(updateAndDraw);
        return;
      }

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // React to cursor / finger movement
        if (pointer.active) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const dist = Math.hypot(dx, dy);

          if (dist < INTERACTION_RADIUS) {
            const influence = 1 - dist / INTERACTION_RADIUS;
            p.vx += pointer.vx * influence * POINTER_STRENGTH;
            p.vy += pointer.vy * influence * POINTER_STRENGTH;
            p.rotationSpeed += (pointer.vx * 0.002) * influence;
          }

          // Subtle whole-screen breeze in your swipe direction
          p.vx += pointer.vx * GLOBAL_BREEZE;
          p.vy += pointer.vy * GLOBAL_BREEZE * 0.5;
        }

        // Apply extra velocity and smoothly damp it back toward 0
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= VELOCITY_DAMPING;
        p.vy *= VELOCITY_DAMPING;

        // Keep spin gentle
        p.rotationSpeed *= 0.98;
        if (Math.abs(p.rotationSpeed) < 0.015) {
          p.rotationSpeed += p.rotationSpeed >= 0 ? 0.0005 : -0.0005;
        }

        // Normal brisk fall + sine-wave sway + slight wind drift
        p.swayOffset += p.swaySpeed;
        p.y += p.speed;
        p.x += Math.sin(p.swayOffset) * p.swayAmp + WIND_DRIFT;
        p.rotation += p.rotationSpeed;

        // Seamless wrap around viewport edges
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

      // Fade out pointer velocity when you stop moving
      pointer.vx *= 0.85;
      pointer.vy *= 0.85;

      animationFrameId = requestAnimationFrame(updateAndDraw);
    };

    const handleVisibilityChange = () => {
      if (document.hidden && animationFrameId) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
      } else if (!document.hidden && !animationFrameId) {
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