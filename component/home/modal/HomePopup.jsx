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

  // Wait for the page and preloader to finish
  useEffect(() => {
    if (pathname !== "/") {
      setShowPopup(false);
      return;
    }

    if (localStorage.getItem("homePopupShown") === "true") {
      return;
    }

    let cancelled = false;
    let checkInterval;
    let displayTimer;

    const preloaderSelectors = [".preloader", "#preloader", ".rs-preloader"];

    const isPreloaderVisible = () => {
      const preloader = document.querySelector(preloaderSelectors.join(","));

      if (!preloader) return false;

      const styles = window.getComputedStyle(preloader);

      return (
        styles.display !== "none" &&
        styles.visibility !== "hidden" &&
        Number(styles.opacity) > 0 &&
        preloader.getBoundingClientRect().height > 0
      );
    };

    const startPopupCheck = () => {
      checkInterval = setInterval(() => {
        if (!isPreloaderVisible()) {
          clearInterval(checkInterval);

          // Small delay after preloader disappears
          displayTimer = setTimeout(() => {
            if (!cancelled) {
              setShowPopup(true);
            }
          }, 800);
        }
      }, 250);

      // Fallback if the preloader selector is different
      displayTimer = setTimeout(() => {
        if (!cancelled) {
          clearInterval(checkInterval);
          setShowPopup(true);
        }
      }, 15000);
    };

    if (document.readyState === "complete") {
      startPopupCheck();
    } else {
      window.addEventListener("load", startPopupCheck, {
        once: true,
      });
    }

    return () => {
      cancelled = true;
      window.removeEventListener("load", startPopupCheck);
      clearInterval(checkInterval);
      clearTimeout(displayTimer);
    };
  }, [pathname]);

  // Prevent background scrolling while popup is open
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
    setCurrentIndex((prev) => (prev === popupImages.length - 1 ? 0 : prev + 1));
  };

  const handleClose = () => {
    localStorage.setItem("homePopupShown", "true");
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
        {/* Header */}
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

        {/* Image */}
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

        {/* Footer */}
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
