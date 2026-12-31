
import { useEffect, useRef } from "react";
import "./Confetti.css";

const COLORS = [
  "#e91e63",
  "#ff6b9d",
  "#ffd1dc",
  "#ffe6ee",
  "#ffeb3b",
  "#4caf50",
  "#00bcd4",
  "#9c27b0",
  "#ff5722",
  "#FFD700",
  "#C0C0C0",
];

class ConfettiParticle {
  constructor(canvas) {
    this.canvas = canvas;

    this.x = Math.random() * canvas.width;
    this.y = -10 - Math.random() * canvas.height * 0.4;

    this.size = Math.random() * 8 + 5;
    this.speedY = Math.random() * 3 + 2;
    this.speedX = Math.random() * 2 - 1;

    this.color = COLORS[Math.floor(Math.random() * COLORS.length)];

    this.rotation = Math.random() * 360;
    this.rotationSpeed = Math.random() * 5 - 2.5;

    this.opacity = 1;

    // Shape remains consistent throughout animation
    this.shape = Math.random() > 0.5 ? "rectangle" : "circle";
    this.swing = Math.random() * 2;
    this.angle = Math.random() * Math.PI * 2;
  }

  update() {
    this.y += this.speedY;
    this.x += this.speedX + Math.sin(this.angle) * this.swing;

    this.angle += 0.03;
    this.rotation += this.rotationSpeed;

    this.speedY += 0.035;

    if (this.y > this.canvas.height * 0.75) {
      this.opacity = Math.max(0, this.opacity - 0.006);
    }
  }

  draw(ctx) {
    ctx.save();

    ctx.globalAlpha = this.opacity;
    ctx.translate(this.x, this.y);
    ctx.rotate((this.rotation * Math.PI) / 180);

    ctx.fillStyle = this.color;

    if (this.shape === "rectangle") {
      ctx.fillRect(
        -this.size / 2,
        -this.size / 3,
        this.size,
        this.size * 0.65
      );
    } else {
      ctx.beginPath();
      ctx.arc(0, 0, this.size / 2, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }
}

function Confetti() {
  const canvasRef = useRef(null);
  const animationRef = useRef(null);
  const particlesRef = useRef([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resizeCanvas = () => {
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = window.innerWidth * pixelRatio;
      canvas.height = window.innerHeight * pixelRatio;

      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;

      ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const particleCount = window.innerWidth < 600 ? 120 : 220;

    particlesRef.current = Array.from(
      { length: particleCount },
      () => new ConfettiParticle({
        width: window.innerWidth,
        height: window.innerHeight,
      })
    );

    const animate = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      particlesRef.current.forEach((particle) => {
        particle.update();
        particle.draw(ctx);
      });

      particlesRef.current = particlesRef.current.filter(
        (particle) =>
          particle.y < window.innerHeight + 50 && particle.opacity > 0
      );

      if (particlesRef.current.length > 0) {
        animationRef.current = requestAnimationFrame(animate);
      }
    };

    animate();

    return () => {
      window.removeEventListener("resize", resizeCanvas);

      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }

      particlesRef.current = [];
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    };
  }, []);

  return <canvas ref={canvasRef} className="confetti-canvas" />;
}

export default Confetti;
