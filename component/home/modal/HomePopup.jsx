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
    link: "",
  },
  {
    id: 2,
    image: "/assets/images/admission/2.jpeg",
    title: "Admission Open for PGDM – Energy Management",
    link: "https://zoom.us/meeting/register/u-ocVnc2T5e6bzso7qQF6w",
  },
];

// Remembers popup dismissal until the page is fully reloaded
let popupDismissed = false;
export default function HomePopup() {
  const pathname = usePathname();

  const [showPopup, setShowPopup] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Preload all popup images
  useEffect(() => {
    popupImages.forEach((item) => {
      const img = new window.Image();
      img.src = item.image;
    });
  }, []);

  // Show popup after preloader finishes
  useEffect(() => {
    if (pathname !== "/" || popupDismissed) return;

    let cancelled = false;
    let checkInterval;
    let displayTimer;
    let fallbackTimer;

    const preloaderSelectors = [".preloader", "#preloader", ".rs-preloader"];

    const isPreloaderVisible = () => {
      const preloader = document.querySelector(preloaderSelectors.join(","));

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
      if (cancelled || popupDismissed) return;

      clearInterval(checkInterval);
      clearTimeout(fallbackTimer);

      displayTimer = setTimeout(() => {
        if (!cancelled && !popupDismissed) {
          setShowPopup(true);
        }
      }, 700);
    };

    const checkPreloader = () => {
      if (!isPreloaderVisible()) {
        openPopup();
      }
    };

    checkInterval = setInterval(checkPreloader, 100);
    checkPreloader();

    fallbackTimer = setTimeout(openPopup, 15000);

    return () => {
      cancelled = true;
      clearInterval(checkInterval);
      clearTimeout(displayTimer);
      clearTimeout(fallbackTimer);
    };
  }, [pathname]);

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

  // Automatic slider - every 3 seconds
  useEffect(() => {
    if (!showPopup || popupImages.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % popupImages.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [showPopup]);

  // Manual next slide
  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % popupImages.length);
  };

  const handleClose = () => {
    popupDismissed = true;
    setShowPopup(false);
  };

  if (pathname !== "/" || !showPopup || popupImages.length === 0) {
    return null;
  }

  const currentImage = popupImages[currentIndex];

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

        {/* Crossfade Slider */}
        <div className="home-popup-body">
          <a
            href={currentImage.link || "/admission"}
            target={currentImage.link ? "_blank" : "_self"}
            rel={currentImage.link ? "noopener noreferrer" : undefined}
            aria-label="View admission details"
            className="home-popup-image-link"
          >
            <div className="home-popup-slider">
              {popupImages.map((item, index) => (
                <Image
                  key={item.id}
                  src={item.image}
                  alt={item.title}
                  width={800}
                  height={450}
                  priority={index === 0}
                  className={`home-popup-slide ${
                    currentIndex === index ? "active" : ""
                  }`}
                />
              ))}
            </div>
          </a>
        </div>

        {/* Footer */}
        <div className="home-popup-footer">
          {popupImages.length > 1 && (
            <button
              type="button"
              className="btn home-popup-next-button fs-4"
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
