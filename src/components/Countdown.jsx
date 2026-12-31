
import { useEffect, useRef, useState } from "react";
import "./Countdown.css";

function Countdown({ onBirthdayReached, birthdayReached }) {
  const [time, setTime] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  const [prevTime, setPrevTime] = useState({
    days: null,
    hours: null,
    minutes: null,
    seconds: null,
  });

  const celebrationTriggered = useRef(false);

  useEffect(() => {
    if (birthdayReached) return;

    // New Year 2027 — local browser time
    const targetDate = new Date(2027, 0, 1, 0, 0, 0).getTime();

    const updateCountdown = () => {
      const now = Date.now();
      const diff = Math.max(0, targetDate - now);

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor(
        (diff / (1000 * 60 * 60)) % 24
      );
      const minutes = Math.floor(
        (diff / (1000 * 60)) % 60
      );
      const seconds = Math.floor(
        (diff / 1000) % 60
      );

      setTime({ days, hours, minutes, seconds });

      if (diff <= 0 && !celebrationTriggered.current) {
        celebrationTriggered.current = true;
        onBirthdayReached();
      }
    };

    updateCountdown();

    const interval = setInterval(updateCountdown, 1000);

    return () => clearInterval(interval);
  }, [birthdayReached, onBirthdayReached]);

  useEffect(() => {
    setPrevTime(time);
  }, [time]);

  const Digit = ({ value, label, prevValue }) => {
    const shouldFlip = prevValue !== null && prevValue !== value;

    return (
      <div className="digit">
        <div className={`card ${shouldFlip ? "flip" : ""}`}>
          <div className="text">
            {String(value).padStart(2, "0")}
          </div>
        </div>

        <div className="label">{label}</div>
      </div>
    );
  };

  if (birthdayReached) {
    return (
      <section className="countdown">
        <div className="flip-timer">
          <span className="birthday-celebration">
            🎉 It's New Year 2027! 🎉
          </span>
        </div>
      </section>
    );
  }

  return (
    <section className="countdown">
      <div className="flip-timer">
        <Digit
          value={time.days}
          label="Days"
          prevValue={prevTime.days}
        />

        <Digit
          value={time.hours}
          label="Hours"
          prevValue={prevTime.hours}
        />

        <Digit
          value={time.minutes}
          label="Minutes"
          prevValue={prevTime.minutes}
        />

        <Digit
          value={time.seconds}
          label="Seconds"
          prevValue={prevTime.seconds}
        />
      </div>
    </section>
  );
}

export default Countdown;
