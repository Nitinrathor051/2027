
import { gsap } from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { useRef, useState } from "react";
import "./App.css";

import CelebrationPage from "./components/CelebrationPage";
import Countdown from "./components/Countdown";
import Effects from "./components/Effects";
import Gallery from "./components/Gallery";
import Hearts from "./components/Hearts";
import MessageCard from "./components/MessageCard";
import MusicPlayer from "./components/MusicPlayer";

gsap.registerPlugin(ScrollToPlugin);

function App() {
  const [currentPage, setCurrentPage] = useState(1);

  const [birthdayReached, setBirthdayReached] = useState(() => {
    return localStorage.getItem("newYear2027Reached") === "true";
  });

  const [showEffects, setShowEffects] = useState(false);

  const page1Ref = useRef(null);
  const page2Ref = useRef(null);
  const page3Ref = useRef(null);
  const page4Ref = useRef(null);
  const musicPlayerRef = useRef(null);

  const isAnimating = useRef(false);

  // Page navigation with GSAP animation
  const goToPage = (pageNumber) => {
    if (
      isAnimating.current ||
      pageNumber === currentPage ||
      pageNumber < 1 ||
      pageNumber > 4
    ) {
      return;
    }

    const refs = {
      1: page1Ref,
      2: page2Ref,
      3: page3Ref,
      4: page4Ref,
    };

    const currentPageRef = refs[currentPage];
    const nextPageRef = refs[pageNumber];

    if (!currentPageRef?.current || !nextPageRef?.current) return;

    isAnimating.current = true;

    const currentElement = currentPageRef.current;
    const nextElement = nextPageRef.current;

    const isForward = pageNumber > currentPage;

    // Prepare next page
    gsap.set(nextElement, {
      x: isForward ? "100%" : "-100%",
      opacity: 0,
      visibility: "visible",
    });

    // Animate current page out
    gsap.to(currentElement, {
      x: isForward ? "-100%" : "100%",
      opacity: 0,
      duration: 0.6,
      ease: "power2.inOut",
    });

    // Animate next page in
    gsap.to(nextElement, {
      x: "0%",
      opacity: 1,
      duration: 0.6,
      ease: "power2.inOut",
      delay: 0.2,

      onComplete: () => {
        setCurrentPage(pageNumber);

        gsap.set(currentElement, {
          x: "0%",
          opacity: 1,
          visibility: "hidden",
        });

        gsap.to(window, {
          duration: 0.3,
          scrollTo: { y: 0 },
        });

        isAnimating.current = false;
      },
    });
  };

  // Called when countdown reaches New Year
  const handleBirthdayReached = () => {
    if (birthdayReached) return;

    setBirthdayReached(true);
    localStorage.setItem("newYear2027Reached", "true");

    setShowEffects(true);

    setTimeout(() => {
      setShowEffects(false);
    }, 10000);
  };

  return (
    <div className="app">
      <MusicPlayer ref={musicPlayerRef} />
      <Hearts />

      {/* PAGE 1: Countdown */}
      <div
        ref={page1Ref}
        className={`page ${currentPage === 1 ? "active" : ""}`}
        style={{
          visibility: currentPage === 1 ? "visible" : "hidden",
        }}
      >
        <section className="hero">
          <h1 id="heroTitle">
            {birthdayReached ? (
              <>
                🎉 Happy New Year 2027 🎆
                <span className="highlight"> Kashish 💖</span>
              </>
            ) : (
              <>
                Counting down to{" "}
                <span className="highlight">New Year 2027</span> ✨
              </>
            )}
          </h1>

          <p>
            As this New Year begins, I just want you to know
            how special you are 💫
          </p>
        </section>

        <Countdown
          onBirthdayReached={handleBirthdayReached}
          birthdayReached={birthdayReached}
        />

        <section className="teaser">
          <h2 id="teaserHeading">
            {birthdayReached
              ? "✨ Let's welcome 2027 with smiles & new memories ✨"
              : "✨ A special celebration awaits you at midnight... ✨"}
          </h2>

          <p className="teaser-hint">
            Something magical is about to unfold 💫
          </p>
        </section>

        <button
          id="surpriseBtn"
          className="celebrate-btn"
          disabled={!birthdayReached}
          onClick={() => goToPage(2)}
        >
          🎀 Let's Celebrate
        </button>
      </div>

      {/* PAGE 2: Celebration and Q&A */}
      <div
        ref={page2Ref}
        className={`page ${currentPage === 2 ? "active" : ""}`}
        style={{
          visibility: currentPage === 2 ? "visible" : "hidden",
        }}
      >
        <CelebrationPage
          onComplete={() => goToPage(3)}
          musicPlayerRef={musicPlayerRef}
        />
      </div>

      {/* PAGE 3: Personal Message + Timeline */}
      <div
        ref={page3Ref}
        className={`page ${currentPage === 3 ? "active" : ""}`}
        style={{
          visibility: currentPage === 3 ? "visible" : "hidden",
        }}
      >
        <button
          className="back-btn"
          onClick={() => goToPage(2)}
        >
          ← Back
        </button>

        <MessageCard
          isActive={currentPage === 3}
          onContinueToGallery={() => goToPage(4)}
        />
      </div>

      {/* PAGE 4: Gallery and Final Wishes */}
      <div
        ref={page4Ref}
        className={`page ${currentPage === 4 ? "active" : ""}`}
        style={{
          visibility: currentPage === 4 ? "visible" : "hidden",
        }}
      >
        <button
          className="back-btn"
          onClick={() => goToPage(3)}
        >
          ← Back
        </button>

        <Gallery isActive={currentPage === 4} />

        <section className="final">
          <h2 className="final-message">
            💖 With Best Wishes — Nitin ✨
          </h2>

          <p className="final-subtitle">
            May 2027 bring you peace, confidence, happiness,
            and countless reasons to smile 🌸
          </p>
        </section>
      </div>

      {/* Celebration Effects */}
      {showEffects && <Effects />}
    </div>
  );
}

export default App;
