
import { useEffect, useRef } from "react";
import "./Hearts.css";

function Hearts() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const symbols = ["✨", "💖", "🌸"];
    const animationFrames = new Set();
    const activeHearts = new Set();

    const spawnHeart = () => {
      if (!container.isConnected) return;

      const heart = document.createElement("div");

      heart.className = "heart";
      heart.textContent =
        symbols[Math.floor(Math.random() * symbols.length)];

      const x = Math.random() * window.innerWidth;
      const size = 16 + Math.random() * 18;
      const drift = -40 + Math.random() * 80;
      const duration = 6000 + Math.random() * 4000;

      heart.style.left = `${x}px`;
      heart.style.fontSize = `${size}px`;

      container.appendChild(heart);
      activeHearts.add(heart);

      const startTime = performance.now();

      const animate = (currentTime) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(1, elapsed / duration);

        const ease = 1 - Math.pow(1 - progress, 3);

        const translateY = -(ease * window.innerHeight);
        const translateX = drift * progress;
        const rotate = progress * 20;
        const opacity = 1 - progress;

        heart.style.transform = `
          translateY(${translateY}px)
          translateX(${translateX}px)
          rotate(${rotate}deg)
        `;

        heart.style.opacity = opacity;

        if (progress < 1 && heart.isConnected) {
          const frame = requestAnimationFrame(animate);
          animationFrames.add(frame);
        } else {
          heart.remove();
          activeHearts.delete(heart);
        }
      };

      const frame = requestAnimationFrame(animate);
      animationFrames.add(frame);
    };

    // Initial floating hearts
    spawnHeart();

    // Continuously create new hearts
    const interval = setInterval(spawnHeart, 700);

    return () => {
      clearInterval(interval);

      animationFrames.forEach(cancelAnimationFrame);
      animationFrames.clear();

      activeHearts.forEach((heart) => heart.remove());
      activeHearts.clear();
    };
  }, []);

  return (
    <div
      className="hearts"
      ref={containerRef}
      aria-hidden="true"
    />
  );
}

export default Hearts;
