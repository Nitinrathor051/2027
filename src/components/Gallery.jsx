
import { gsap } from "gsap";
import { useCallback, useEffect, useRef, useState } from "react";
import "./Gallery.css";

function Gallery({ isActive }) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const galleryRef = useRef(null);
  const photosRef = useRef([]);
  const lightboxImgRef = useRef(null);
  const animationRef = useRef(null);
  const isTransitioning = useRef(false);

  const photos = [
    { src: "/images/pic1.jpeg", alt: "Memory 1" },
    { src: "/images/pic2.jpeg", alt: "Memory 2" },
    { src: "/images/pic3.jpeg", alt: "Memory 3" },
    { src: "/images/pic4.jpeg", alt: "Memory 4" },
    { src: "/images/pic5.jpeg", alt: "Memory 5" },
    { src: "/images/pic6.jpeg", alt: "Memory 6" },
  ];

  // Reveal gallery photos when section becomes active
  useEffect(() => {
    if (!isActive) return;

    const photoElements = photosRef.current.filter(Boolean);

    if (!photoElements.length) return;

    animationRef.current?.kill();

    animationRef.current = gsap.fromTo(
      photoElements,
      {
        autoAlpha: 0,
        y: 35,
        scale: 0.92,
      },
      {
        autoAlpha: 1,
        y: 0,
        scale: 1,
        duration: 0.7,
        stagger: 0.15,
        ease: "power3.out",
        delay: 0.2,
        clearProps: "transform",
      }
    );

    return () => {
      animationRef.current?.kill();
      animationRef.current = null;
    };
  }, [isActive]);

  // Open lightbox
  const openLightbox = (index) => {
    setCurrentIndex(index);
    setLightboxOpen(true);
    isTransitioning.current = false;
  };

  // Close lightbox
  const closeLightbox = useCallback(() => {
    setLightboxOpen(false);
    isTransitioning.current = false;
  }, []);

  // Prevent background scrolling
  useEffect(() => {
    if (!lightboxOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [lightboxOpen]);

  // Animate lightbox image
  useEffect(() => {
    if (!lightboxOpen || !lightboxImgRef.current) return;

    const animation = gsap.fromTo(
      lightboxImgRef.current,
      {
        scale: 0.85,
        opacity: 0,
      },
      {
        scale: 1,
        opacity: 1,
        duration: 0.4,
        ease: "power2.out",
      }
    );

    return () => animation.kill();
  }, [lightboxOpen, currentIndex]);

  // Navigate between photos
  const changePhoto = useCallback(
    (direction) => {
      if (isTransitioning.current || !lightboxImgRef.current) return;

      isTransitioning.current = true;

      const newIndex =
        (currentIndex + direction + photos.length) % photos.length;

      gsap.to(lightboxImgRef.current, {
        x: direction > 0 ? -70 : 70,
        opacity: 0,
        duration: 0.2,
        ease: "power2.in",
        onComplete: () => {
          setCurrentIndex(newIndex);
          isTransitioning.current = false;
        },
      });
    },
    [currentIndex, photos.length]
  );

  const showNext = useCallback(() => {
    changePhoto(1);
  }, [changePhoto]);

  const showPrev = useCallback(() => {
    changePhoto(-1);
  }, [changePhoto]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (!lightboxOpen) return;

      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") showPrev();
      if (event.key === "ArrowRight") showNext();
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [lightboxOpen, closeLightbox, showNext, showPrev]);

  return (
    <section className="gallery" ref={galleryRef}>
      <h2>♡ A Few Frames, A Lot of Grace ♡</h2>

      <p className="gallery-subtitle">
        Little moments, beautiful memories, endless smiles ✨
      </p>

      <div className="photos">
        {photos.map((photo, index) => (
          <img
            key={photo.src}
            ref={(el) => (photosRef.current[index] = el)}
            src={photo.src}
            alt={photo.alt}
            onClick={() => openLightbox(index)}
            loading="eager"
            decoding="async"
          />
        ))}
      </div>

      {lightboxOpen && (
        <div
          className="lightbox"
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label="Photo gallery"
        >
          <div className="lightbox-counter">
            {currentIndex + 1} / {photos.length}
          </div>

          <img
            ref={lightboxImgRef}
            src={photos[currentIndex].src}
            alt={photos[currentIndex].alt}
            onClick={(event) => event.stopPropagation()}
          />

          <button
            className="lightbox-close"
            onClick={closeLightbox}
            aria-label="Close lightbox"
          >
            ✕
          </button>

          <button
            className="nav-btn nav-prev"
            onClick={(event) => {
              event.stopPropagation();
              showPrev();
            }}
            aria-label="Previous photo"
          >
            ‹
          </button>

          <button
            className="nav-btn nav-next"
            onClick={(event) => {
              event.stopPropagation();
              showNext();
            }}
            aria-label="Next photo"
          >
            ›
          </button>
        </div>
      )}
    </section>
  );
}

export default Gallery;
