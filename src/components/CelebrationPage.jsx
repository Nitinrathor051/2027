
import { gsap } from "gsap";
import { useCallback, useEffect, useRef, useState } from "react";
import "./CelebrationPage.css";
import Confetti from "./Confetti";

// Generate floating star positions
const generateStarPositions = () =>
  [...Array(15)].map(() => ({
    left: Math.random() * 100,
    delay: Math.random() * 5,
    duration: 8 + Math.random() * 4,
  }));

const starPositions = generateStarPositions();

const buntingText = "Happy New Year 2027";

function CelebrationPage({ onComplete, musicPlayerRef }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showButtons, setShowButtons] = useState(false);

  const [activatedButtons, setActivatedButtons] = useState({
    lights: false,
    music: false,
    decorate: false,
    balloons: false,
    message: false,
  });

  const [lightsOn, setLightsOn] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  const rootRef = useRef(null);
  const balloonRef = useRef(null);
  const balloonAnimationRef = useRef(null);

  const isTransitioning = useRef(false);
  const isCompleting = useRef(false);
  const timersRef = useRef(new Set());

  const slides = [
    {
      icon: "🎆",
      text: "🎉 Happy New Year 2027! 🎉",
      type: "announcement",
    },
    {
      icon: "✨",
      text: "Do you wanna see the celebration setup??",
      type: "question",
      options: [
        { text: "Yes!", value: "yes" },
        { text: "No", value: "no" },
      ],
    },
    {
      icon: "🎇",
      text: "Let's welcome the New Year together!",
      type: "announcement",
    },
  ];

  // Manage timers
  const schedule = useCallback((callback, delay) => {
    const timer = setTimeout(() => {
      timersRef.current.delete(timer);
      callback();
    }, delay);

    timersRef.current.add(timer);
    return timer;
  }, []);

  // Cleanup
  useEffect(() => {
    return () => {
      timersRef.current.forEach(clearTimeout);
      timersRef.current.clear();

      balloonAnimationRef.current?.kill();

      if (rootRef.current) {
        gsap.killTweensOf(
          rootRef.current.querySelectorAll("*")
        );
      }
    };
  }, []);

  // Animate current slide
  const handleNext = () => {
    if (isTransitioning.current) return;

    isTransitioning.current = true;

    const slide = rootRef.current?.querySelector(".slide-content");

    if (currentSlide < slides.length - 1) {
      gsap.to(slide, {
        opacity: 0,
        y: -30,
        duration: 0.4,
        onComplete: () => {
          setCurrentSlide((prev) => prev + 1);

          requestAnimationFrame(() => {
            const updatedSlide =
              rootRef.current?.querySelector(".slide-content");

            gsap.fromTo(
              updatedSlide,
              { opacity: 0, y: 30 },
              {
                opacity: 1,
                y: 0,
                duration: 0.5,
                onComplete: () => {
                  isTransitioning.current = false;
                },
              }
            );
          });
        },
      });
    } else {
      gsap.to(
        rootRef.current?.querySelector(".slides-container"),
        {
          opacity: 0,
          scale: 0.9,
          duration: 0.5,
          onComplete: () => {
            setShowButtons(true);
            isTransitioning.current = false;
          },
        }
      );
    }
  };

  // Handle Yes / No answers
  const handleAnswer = (value) => {
    if (isTransitioning.current) return;

    if (value === "no") {
      gsap.to(
        rootRef.current?.querySelector(".question-options"),
        {
          x: -20,
          duration: 0.1,
          yoyo: true,
          repeat: 5,
        }
      );
    } else {
      handleNext();
    }
  };

  // Sequential button visibility
  const showMusicButton = activatedButtons.lights;
  const showDecorateButton = activatedButtons.music;
  const showBalloonsButton = activatedButtons.decorate;
  const showMessageButton = activatedButtons.balloons;

  // Animate celebration buttons
  useEffect(() => {
    if (!showButtons) return;

    const buttons =
      rootRef.current?.querySelector(".celebration-buttons");

    gsap.fromTo(
      buttons,
      { opacity: 0, scale: 0.8 },
      {
        opacity: 1,
        scale: 1,
        duration: 0.6,
        ease: "back.out(1.7)",
      }
    );
  }, [showButtons]);

  // Animate newly visible buttons
  useEffect(() => {
    if (!showButtons) return;

    const buttonTypes = [
      "music",
      "decorate",
      "balloons",
      "message",
    ];

    buttonTypes.forEach((type) => {
      if (!activatedButtons[type]) return;

      const button = rootRef.current?.querySelector(
        `[data-button="${type}"]`
      );

      if (button) {
        gsap.fromTo(
          button,
          {
            opacity: 0,
            x: -30,
            scale: 0.8,
            y: type === "message" ? 30 : 0,
          },
          {
            opacity: 1,
            x: 0,
            scale: 1,
            y: 0,
            duration: 0.6,
            ease: "back.out(1.7)",
          }
        );
      }
    });
  }, [activatedButtons, showButtons]);

  // Fly balloons animation
const launchBalloons = () => {
  const container = balloonRef.current;

  if (!container) return;

  const balloons = container.querySelectorAll(".balloon");

  if (!balloons.length) return;

  balloonAnimationRef.current?.kill();

  gsap.set(container, {
    autoAlpha: 1,
    pointerEvents: "none",
  });

  gsap.set(balloons, {
    y: window.innerHeight + 150,
    opacity: 0,
    scale: 0.7,
  });

  balloonAnimationRef.current = gsap.to(balloons, {
    y: -window.innerHeight - 250,
    opacity: 1,
    scale: 1,
    duration: 5,
    stagger: {
      each: 0.2,
      from: "random",
    },
    ease: "none",

    onComplete: () => {
      gsap.set(balloons, {
        opacity: 0,
      });

      gsap.set(container, {
        autoAlpha: 0,
      });
    },
  });

  // Confetti celebration
  setShowConfetti(true);

  schedule(() => {
    setShowConfetti(false);
  }, 4000);
};

  // Trigger balloon animation after React renders balloons
  useEffect(() => {
    if (!activatedButtons.balloons) return;

    const timer = setTimeout(() => {
      launchBalloons();
    }, 100);

    return () => clearTimeout(timer);
  }, [activatedButtons.balloons]);

  // Handle celebration button clicks
  const handleButtonClick = (buttonType) => {
    if (activatedButtons[buttonType]) return;

    // Message button: move to message page
    if (buttonType === "message") {
      if (isCompleting.current) return;

      isCompleting.current = true;

      const button = rootRef.current?.querySelector(
        `[data-button="${buttonType}"]`
      );

      if (button) {
        gsap.to(button, {
          scale: 0.95,
          duration: 0.1,
          yoyo: true,
          repeat: 1,
          ease: "power2.inOut",
        });
      }

      schedule(() => {
        onComplete?.();
      }, 1500);

      return;
    }

    const button = rootRef.current?.querySelector(
      `[data-button="${buttonType}"]`
    );

    if (button) {
      gsap.to(button, {
        scale: 0.95,
        duration: 0.1,
        yoyo: true,
        repeat: 1,
        ease: "power2.inOut",
      });
    }

    setActivatedButtons((prev) => ({
      ...prev,
      [buttonType]: true,
    }));

    // Turn on lights
    if (buttonType === "lights") {
      setLightsOn(true);

      gsap.to(rootRef.current, {
        background:
          "linear-gradient(135deg, #fff0f4 0%, #f9dce6 50%, #f6e9df 100%)",
        duration: 1.5,
        ease: "power2.inOut",
      });

      return;
    }

    // Play music
    if (buttonType === "music") {
      musicPlayerRef?.current?.play();
    }

    // Balloons are launched by the useEffect above
    if (buttonType === "balloons") {
      return;
    }

    // Decoration animations
    schedule(() => {
      const decoration = rootRef.current?.querySelector(
        `.decoration-${buttonType}`
      );

      if (!decoration) return;

      if (buttonType === "decorate") {
        gsap.fromTo(
          decoration,
          { opacity: 0, y: 100 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power2.out",
          }
        );
      }

      if (buttonType === "music") {
        gsap.fromTo(
          decoration,
          { opacity: 0 },
          {
            opacity: 1,
            duration: 1.2,
            ease: "power2.out",
          }
        );
      }
    }, 200);
  };

  return (
    <div
      ref={rootRef}
      className={`celebration-page ${lightsOn ? "lights-on" : ""}`}
    >
      {showConfetti && <Confetti />}

      {/* Floating stars */}
      <div className="floating-hearts-bg" aria-hidden="true">
        {starPositions.map((pos, i) => (
          <div
            key={i}
            className="heart-float"
            style={{
              left: `${pos.left}%`,
              animationDelay: `${pos.delay}s`,
              animationDuration: `${pos.duration}s`,
            }}
          >
            ✨
          </div>
        ))}
      </div>

      {/* Intro slides */}
      {!showButtons && (
        <div className="slides-container">
          <div className="slide-content">
            <div className="slide-icon">
              {slides[currentSlide].icon}
            </div>

            <h2 className="slide-text">
              {slides[currentSlide].text}
            </h2>

            {slides[currentSlide].type === "question" ? (
              <div className="question-options">
                {slides[currentSlide].options.map((option) => (
                  <button
                    key={option.value}
                    className={`option-button ${
                      option.value === "yes"
                        ? "yes-button"
                        : "no-button"
                    }`}
                    onClick={() => handleAnswer(option.value)}
                    type="button"
                  >
                    {option.text}{" "}
                    {option.value === "yes" && "👆"}
                  </button>
                ))}
              </div>
            ) : (
              <button
                className="next-button"
                onClick={handleNext}
                type="button"
              >
                {currentSlide < slides.length - 1
                  ? "Next"
                  : "Let's Go! 🎉"}
              </button>
            )}
          </div>

          <div className="slide-progress">
            {slides.map((_, index) => (
              <div
                key={index}
                className={`progress-dot ${
                  index === currentSlide ? "active" : ""
                } ${
                  index < currentSlide ? "completed" : ""
                }`}
              />
            ))}
          </div>
        </div>
      )}

      {/* Celebration buttons */}
      {showButtons && (
        <>
          <div className="celebration-buttons">
            <h2 className="celebration-title">
              Let's Celebrate! 🎆
            </h2>

            <p className="celebration-subtitle">
              Click the buttons to decorate
            </p>

            <div className="buttons-grid">
              {!activatedButtons.lights && (
                <button
                  className="action-button lights-button"
                  data-button="lights"
                  onClick={() => handleButtonClick("lights")}
                  type="button"
                >
                  💡 Turn On the Lights
                </button>
              )}

              {showMusicButton && !activatedButtons.music && (
                <button
                  className="action-button music-button"
                  data-button="music"
                  onClick={() => handleButtonClick("music")}
                  type="button"
                >
                  🎵 Play Music
                </button>
              )}

              {showDecorateButton && !activatedButtons.decorate && (
                <button
                  className="action-button decorate-button"
                  data-button="decorate"
                  onClick={() => handleButtonClick("decorate")}
                  type="button"
                >
                  🎨 Decorate
                </button>
              )}

              {showBalloonsButton && !activatedButtons.balloons && (
                <button
                  className="action-button balloons-button"
                  data-button="balloons"
                  onClick={() => handleButtonClick("balloons")}
                  type="button"
                >
                  🎈 Fly the Balloons
                </button>
              )}

              {showMessageButton && !activatedButtons.message && (
                <button
                  className="action-button message-button"
                  data-button="message"
                  onClick={() => handleButtonClick("message")}
                  type="button"
                >
                  💌 I Have a Special Message!
                </button>
              )}
            </div>
          </div>

          {/* Decorations */}
          <div className="decorations-container">
            {/* String lights */}
            {activatedButtons.lights && (
              <div className="decoration-lights string-lights">
                {[...Array(20)].map((_, i) => (
                  <div
                    key={i}
                    className={`light light-${i % 4}`}
                    style={{
                      left: `${5 + i * 4.5}%`,
                      animationDelay: `${i * 0.1}s`,
                    }}
                  />
                ))}
              </div>
            )}

            {/* Bunting */}
            {activatedButtons.decorate && (
              <div className="decoration-decorate bunting">
                <div className="bunting-string">
                  {buntingText.split("").map((letter, i) => (
                    <div
                      key={i}
                      className={`bunting-flag flag-${i % 3}`}
                    >
                      {letter === " " ? "\u00A0" : letter}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Cake */}
            {activatedButtons.music && (
              <div className="decoration-music cake-container">
                <div className="cake">
                  <div className="cake-layer layer-3"></div>
                  <div className="cake-layer layer-2"></div>
                  <div className="cake-layer layer-1"></div>

                  <div className="cake-candles">
                    {[...Array(5)].map((_, i) => (
                      <div key={i} className="candle">
                        <div className="flame"></div>
                        <div className="wick"></div>
                      </div>
                    ))}
                  </div>

                  <div className="cake-decoration flower-decoration"></div>
                </div>
              </div>
            )}

            {/* Balloons */}
            {activatedButtons.balloons && (
              <div
                className="decoration-balloons"
                ref={balloonRef}
                aria-hidden="true"
              >
                {[...Array(8)].map((_, i) => (
                  <div
                    key={i}
                    className={`balloon balloon-${i % 3}`}
                    style={{
                      left: `${8 + i * 12}%`,
                    }}
                  >
                    <div className="balloon-body"></div>
                    <div className="balloon-string"></div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}

export default CelebrationPage;
