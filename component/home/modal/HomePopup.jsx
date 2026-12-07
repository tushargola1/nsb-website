
"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import "./HomePopup.css";

const popupImages = [
  {
    id: 1,
    image: "/assets/images/admission/1.jpeg",
    title: "Admission Open for PGDM – Energy Management",
  },
];

export default function HomePopup() {
  const pathname = usePathname();

  const [showPopup, setShowPopup] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Runs only once when the component initially mounts.
  // Client-side navigation back to Home will not trigger it again.
  useEffect(() => {
    if (pathname !== "/") return;

    let cancelled = false;
    let checkInterval;
    let displayTimer;
    let fallbackTimer;

    const preloaderSelectors = [
      ".preloader",
      "#preloader",
      ".rs-preloader",
    ];

    const isPreloaderVisible = () => {
      const preloader = document.querySelector(
        preloaderSelectors.join(",")
      );

      if (!preloader) return false;

      const styles = window.getComputedStyle(preloader);
      const rect = preloader.getBoundingClientRect();

      return (
        styles.display !== "none" &&
        styles.visibility !== "hidden" &&
        Number(styles.opacity) > 0 &&
        rect.width > 0 &&
        rect.height > 0
      );
    };

    const openPopup = () => {
      if (cancelled) return;

      clearInterval(checkInterval);
      clearTimeout(fallbackTimer);

      // Wait for the homepage to paint behind the popup
      displayTimer = setTimeout(() => {
        if (!cancelled) {
          setShowPopup(true);
        }
      }, 700);
    };

    const checkPreloader = () => {
      if (!isPreloaderVisible()) {
        clearInterval(checkInterval);
        openPopup();
      }
    };

    // Start checking immediately
    checkInterval = setInterval(checkPreloader, 100);
    checkPreloader();

    // Fallback in case the preloader selector does not match
    fallbackTimer = setTimeout(() => {
      openPopup();
    }, 15000);

    return () => {
      cancelled = true;
      clearInterval(checkInterval);
      clearTimeout(displayTimer);
      clearTimeout(fallbackTimer);
    };

    // Intentionally run only on initial component mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Lock background scrolling while popup is open
  useEffect(() => {
    if (!showPopup) return;

    const previousOverflow = document.body.style.overflow;
    const previousPaddingRight = document.body.style.paddingRight;

    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = "hidden";

    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        handleClose();
      }
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.body.style.paddingRight = previousPaddingRight;
      document.removeEventListener("keydown", handleEscape);
    };
  }, [showPopup]);

  if (pathname !== "/" || !showPopup || popupImages.length === 0) {
    return null;
  }

  const currentImage = popupImages[currentIndex];

  const handleNext = () => {
    setCurrentIndex((prev) =>
      prev === popupImages.length - 1 ? 0 : prev + 1
    );
  };

  const handleClose = () => {
    setShowPopup(false);
  };

  return (
    <div
      className="home-popup-overlay"
      onClick={handleClose}
      role="presentation"
    >
      <div
        className="home-popup-content"
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="homePopupTitle"
      >
        <div className="home-popup-header">
          <h5 id="homePopupTitle">{currentImage.title}</h5>

          <button
            type="button"
            className="home-popup-close"
            onClick={handleClose}
            aria-label="Close popup"
          >
            &times;
          </button>
        </div>

        <div className="home-popup-body">
          <a
            href="/admission"
            aria-label="View admission details"
            className="home-popup-image-link"
          >
            <Image
              key={currentImage.id}
              src={currentImage.image}
              alt={currentImage.title}
              width={800}
              height={450}
              priority
              className="home-popup-image"
            />
          </a>
        </div>

        <div className="home-popup-footer">
          {popupImages.length > 1 && (
            <button
              type="button"
              className="btn btn-primary"
              onClick={handleNext}
            >
              Next
            </button>
          )}

          <button
            type="button"
            className="btn btn-secondary fs-4"
            onClick={handleClose}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
