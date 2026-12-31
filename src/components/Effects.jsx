
import { useEffect } from "react";
import "./Effects.css";

function Effects() {
  useEffect(() => {
    const timers = [];
    const elements = new Set();

    const schedule = (callback, delay) => {
      const timer = setTimeout(callback, delay);
      timers.push(timer);
    };

    const addElement = (element, duration) => {
      document.body.appendChild(element);
      elements.add(element);

      schedule(() => {
        element.remove();
        elements.delete(element);
      }, duration);
    };

    const colors = [
      "#FF6B9D",
      "#FFC837",
      "#C4FAF8",
      "#FF85A2",
      "#A78BFA",
      "#60D399",
      "#FFD93D",
      "#6BCF7F",
    ];

    const createFirework = (x, y, color) => {
      const firework = document.createElement("div");

      firework.className = "firework";
      firework.style.left = `${x}px`;
      firework.style.top = `${y}px`;

      for (let i = 0; i < 30; i++) {
        const particle = document.createElement("div");

        particle.className = "firework-particle";
        particle.style.background = color;

        const angle = (Math.PI * 2 * i) / 30;
        const velocity = 50 + Math.random() * 100;

        particle.style.setProperty("--tx", `${Math.cos(angle) * velocity}px`);
        particle.style.setProperty("--ty", `${Math.sin(angle) * velocity}px`);

        firework.appendChild(particle);
      }

      addElement(firework, 1500);
    };

    const launchFireworks = () => {
      for (let i = 0; i < 8; i++) {
        schedule(() => {
          const x = (window.innerWidth / 9) * (i + 1);
          const y = 100 + Math.random() * 200;

          createFirework(x, y, colors[i % colors.length]);
        }, i * 400);
      }

      schedule(() => {
        for (let i = 0; i < 6; i++) {
          schedule(() => {
            const x = Math.random() * window.innerWidth;
            const y = 100 + Math.random() * 200;
            const color = colors[Math.floor(Math.random() * colors.length)];

            createFirework(x, y, color);
          }, i * 300);
        }
      }, 2000);
    };

    const launchCrackers = () => {
      const crackerEmojis = ["🎉", "🎊", "✨", "🎆", "🎇", "💫"];

      for (let i = 0; i < 12; i++) {
        schedule(() => {
          const cracker = document.createElement("div");

          cracker.className = "cracker";
          cracker.textContent = crackerEmojis[i % crackerEmojis.length];

          cracker.style.left = `${Math.random() * window.innerWidth}px`;
          cracker.style.top = `${Math.random() * window.innerHeight * 0.6}px`;

          addElement(cracker, 1000);
        }, i * 150);
      }
    };

    // Start fireworks and crackers only
    launchFireworks();
    launchCrackers();

    schedule(launchFireworks, 4000);

    return () => {
      timers.forEach(clearTimeout);

      elements.forEach((element) => element.remove());
      elements.clear();
    };
  }, []);

  return null;
}

export default Effects;
