
import { gsap } from "gsap";
import { useEffect, useRef, useState } from "react";
import Confetti from "./Confetti";
import "./MessageCard.css";

const memories = [
  {
    number: "01",
    title: "6 February 2024",
    subtitle: "Woh Pehli Mulakaat ❤️",
    description:
      "Woh din jab maine tumhe pehli baar dekha tha. Tab kahan pata tha ki ek chhoti si mulaqat dheere-dheere meri zindagi ki itni khoobsurat kahani ban jayegi. Kab tum mere dil ke itne kareeb aa gayi, pata hi nahi chala.",
    symbol: "🌸",
  },
  {
    number: "02",
    title: "12 August 2024",
    subtitle: "Tumhara Pehla Izhaar 💌",
    description:
      "Tumne apne dil ki baat kahi, lekin main chahta tha ki hum pehle dosti se shuruaat karein. Maine tumse thoda waqt maanga tha. Tab kahan pata tha ki yahi dosti ek din itni khoobsurat mohabbat ban jayegi.",
    symbol: "💌",
  },
  {
    number: "03",
    title: "3 March 2026",
    subtitle: "Meri Taraf Se Haan ❤️",
    description:
      "Aakhir woh din aa hi gaya jab maine bhi apne dil ki baat tumse keh di. Jo ehsaas dheere-dheere dosti se shuru hua tha, us din use ek naya naam mil gaya. Aur hamari khoobsurat kahani mohabbat ke ek naye mod par aa gayi.",
    symbol: "💖",
  },
  {
    number: "04",
    title: "17 December 2026",
    subtitle: "Hamari Pehli Kiss 😘",
    description:
      "Phone par hua hamara woh pehla pyaar bhara ehsaas. Bhale hi hum door the, lekin us pal ki mithaas aaj bhi dil mein basi hai. Woh chhota sa lamha hamesha meri yaadon mein rahega.",
    symbol: "💕",
  },
  {
    number: "05",
    title: "18 December 2026",
    subtitle: "Ek Anmol Ehsaas 🥹",
    description:
      "Tumhara woh chhota sa touch, lekin mere liye kitni badi yaad ban gaya. Kuch pal bahut chhote hote hain, magar dil mein hamesha ke liye jagah bana lete hain. Yeh bhi unhi mein se ek hai.",
    symbol: "❤️",
  },
];

function MessageCard({ isActive, onContinueToGallery }) {
  const [curtainsOpened, setCurtainsOpened] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [showTimeline, setShowTimeline] = useState(false);

  const prevIsActive = useRef(isActive);
  const openedRef = useRef(false);
  const timelineRef = useRef(null);

  const curtainLeftRef = useRef(null);
  const curtainRightRef = useRef(null);
  const curtainHintRef = useRef(null);
  const messageContentRef = useRef(null);
  const continueButtonRef = useRef(null);
  const timelineRefElement = useRef(null);

  const message = `Dear Kaju ❤️,

Pata hai, kabhi-kabhi sochta hoon ki hamari kahani kitni alag aur khoobsurat hai.

Ek pehli mulaqat se shuru hua yeh safar, phir dosti, tumhara woh pehla izhaar aur aakhir mein hum dono ka ek-doosre se apne dil ki baat kehna... Har ek pal ki apni ek alag jagah hai mere dil mein.

Shayad main har baar apni feelings sahi se express nahi kar pata, lekin tum mere liye bahut special ho.

Tumhari muskurahat, tumhari baatein aur tumhare saath bitaye hue chhote-chhote pal mere liye bahut maayne rakhte hain.

Main nahi jaanta aane wala waqt hamare liye kya lekar aayega, bas itna chahta hoon ki hum aise hi ek-doosre ka saath dete rahein, haste rahein aur khoobsurat yaadein banate rahein.

2027 mein meri bas ek hi wish hai...
Tumhare chehre par hamesha muskurahat rahe aur hamari kahani mein pyaar ke naye-naye panne judte rahein. ❤️

Yeh toh bas shuruaat hai, meri Kaju. Abhi toh humein saath milkar hazaaron khoobsurat yaadein banani hain.

Happy New Year 2027, Mera Kajuuuuuu! 🥹❤️
love you so much babyyyyyyyy ❤️❤️

With lots of love,
Nitin`;

  // Initial message visibility
  useEffect(() => {
    if (messageContentRef.current) {
      gsap.set(messageContentRef.current, {
        opacity: 0,
        scale: 0.9,
      });
    }

    return () => {
      timelineRef.current?.kill();

      gsap.killTweensOf([
        curtainLeftRef.current,
        curtainRightRef.current,
        curtainHintRef.current,
        messageContentRef.current,
        continueButtonRef.current,
      ]);
    };
  }, []);

  // Handle page transitions
  useEffect(() => {
    let confettiTimer;
    let hideConfettiTimer;
    let resetTimer;

    if (isActive && !prevIsActive.current) {
      confettiTimer = setTimeout(() => {
        setShowConfetti(true);
      }, 100);

      hideConfettiTimer = setTimeout(() => {
        setShowConfetti(false);
      }, 5100);
    }

    if (!isActive && prevIsActive.current) {
      resetTimer = setTimeout(() => {
        timelineRef.current?.kill();
        openedRef.current = false;
        setCurtainsOpened(false);
        setShowTimeline(false);

        gsap.set(
          [curtainLeftRef.current, curtainRightRef.current],
          {
            x: "0%",
            rotationY: 0,
            opacity: 1,
          }
        );

        gsap.set(curtainHintRef.current, {
          opacity: 1,
          scale: 1,
        });

        gsap.set(messageContentRef.current, {
          opacity: 0,
          scale: 0.9,
        });
      }, 300);
    }

    prevIsActive.current = isActive;

    return () => {
      clearTimeout(confettiTimer);
      clearTimeout(hideConfettiTimer);
      clearTimeout(resetTimer);
    };
  }, [isActive]);

  // Animate timeline after it renders
  useEffect(() => {
    if (!showTimeline || !timelineRefElement.current) return;

    const cards =
      timelineRefElement.current.querySelectorAll(".memory-card");

    gsap.fromTo(
      cards,
      {
        opacity: 0,
        y: 45,
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.7,
        stagger: 0.18,
        ease: "power2.out",
      }
    );

    return () => {
      gsap.killTweensOf(cards);
    };
  }, [showTimeline]);

  // Open curtains and reveal message
  const handleOpenCurtains = () => {
    if (openedRef.current) return;

    openedRef.current = true;
    setCurtainsOpened(true);

    timelineRef.current?.kill();

    const isMobile = window.innerWidth <= 768;
    const duration = isMobile ? 1.3 : 1.5;
    const rotationAngle = isMobile ? 12 : 15;

    const timeline = gsap.timeline();
    timelineRef.current = timeline;

    timeline.to(
      curtainHintRef.current,
      {
        opacity: 0,
        scale: 0.8,
        duration: 0.4,
        ease: "power2.in",
      },
      0
    );

    timeline.to(
      curtainLeftRef.current,
      {
        x: "-100%",
        rotationY: -rotationAngle,
        duration,
        ease: "power3.inOut",
      },
      0
    );

    timeline.to(
      curtainRightRef.current,
      {
        x: "100%",
        rotationY: rotationAngle,
        duration,
        ease: "power3.inOut",
      },
      0
    );

    timeline.to(
      [curtainLeftRef.current, curtainRightRef.current],
      {
        opacity: 0,
        duration: 0.5,
        ease: "power2.out",
      },
      duration - 0.2
    );

    timeline.to(
      messageContentRef.current,
      {
        opacity: 1,
        scale: 1,
        duration: isMobile ? 0.8 : 1,
        ease: "back.out(1.2)",
      },
      0.5
    );
  };

  // Open timeline
  const handleShowTimeline = () => {
    setShowTimeline(true);
  };

  // Mobile touch feedback
  const handleTouchStart = () => {
    if (!openedRef.current && curtainHintRef.current) {
      gsap.to(curtainHintRef.current, {
        scale: 0.95,
        duration: 0.1,
      });
    }
  };

  const handleTouchEnd = () => {
    if (!openedRef.current && curtainHintRef.current) {
      gsap.to(curtainHintRef.current, {
        scale: 1,
        duration: 0.1,
      });
    }
  };

  return (
    <section className="message">
      {!showTimeline ? (
        <>
          <h2>💌 A Message From My Heart</h2>

          <div className="curtain-container">
            <div className="curtain-rod"></div>

            <div
              className={`curtain-wrapper ${
                curtainsOpened ? "opened opening" : ""
              }`}
              onClick={handleOpenCurtains}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              role="button"
              tabIndex={curtainsOpened ? -1 : 0}
              aria-label="Open the New Year message"
              aria-pressed={curtainsOpened}
              onKeyDown={(e) => {
                if (
                  (e.key === "Enter" || e.key === " ") &&
                  !openedRef.current
                ) {
                  e.preventDefault();
                  handleOpenCurtains();
                }
              }}
            >
              <div
                ref={curtainLeftRef}
                className="curtain curtain-left"
              />

              <div
                ref={curtainRightRef}
                className="curtain curtain-right"
              />

              {!curtainsOpened && (
                <div
                  ref={curtainHintRef}
                  className="curtain-hint"
                >
                  ✨ Tap or Click to Open ✨
                </div>
              )}
            </div>

            <div
              ref={messageContentRef}
              className="message-content"
              role="article"
              aria-label="Personal New Year message"
            >
              <p className="typed-text">{message}</p>
            </div>
          </div>

          {curtainsOpened && (
            <button
              ref={continueButtonRef}
              className="timeline-start-btn"
              onClick={handleShowTimeline}
            >
              Our Little Memories <span>♡</span>
            </button>
          )}
        </>
      ) : (
        <div className="memory-timeline" ref={timelineRefElement}>
          <div className="timeline-heading">
            <span className="timeline-eyebrow">
              OUR JOURNEY ❤️
            </span>

            <h2>Hamari Mohabbat Ka Safar</h2>

            <p>
              Kuch yaadein sirf yaadein nahi hoti,
              woh dil mein hamesha zinda rehti hain. ❤️
            </p>
          </div>

          <div className="timeline-track">
            {memories.map((memory, index) => (
              <article
                className={`memory-card ${
                  index % 2 === 0 ? "memory-left" : "memory-right"
                }`}
                key={memory.number}
              >
                <div className="memory-dot">
                  {memory.symbol}
                </div>

                <div className="memory-card-inner">
                  <span className="memory-number">
                    CHAPTER {memory.number}
                  </span>

                  <h3>{memory.title}</h3>

                  <h4>{memory.subtitle}</h4>

                  <p>{memory.description}</p>

                  <span className="memory-heart">♡</span>
                </div>
              </article>
            ))}
          </div>

          <div className="timeline-ending">
            <div className="timeline-ending-icon">💌</div>

            <h3>Abhi Toh Kahani Baaki Hai...</h3>

            <p>
              Yeh toh bas shuruaat hai meri Kaju.
              Abhi toh humein saath milkar hazaaron
              khoobsurat yaadein banani hain. ❤️
            </p>

            <button
              className="timeline-gallery-btn"
              onClick={onContinueToGallery}
            >
              Continue to Our Gallery
              <span>→</span>
            </button>
          </div>
        </div>
      )}

      {showConfetti && <Confetti />}
    </section>
  );
}

export default MessageCard;
