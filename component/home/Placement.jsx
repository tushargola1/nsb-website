
"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "./css/HeroBanner.css";

import { Placement as PlacementData } from "../../data/Placement";
import Image from "next/image";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import { useState } from "react";

export default function Placement({ images }) {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);

  // Use prop images if provided, otherwise use default PlacementData
  const placementImages =
    images && images.length > 0 ? images : PlacementData;

  return (
    <section className="hero-banner">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={0}
        loop={placementImages.length > 1}
        speed={1000}
        navigation
        autoplay={{
          delay: 6000,
          disableOnInteraction: false,
        }}
        breakpoints={{
          0: {
            slidesPerView: 1,
          },
          576: {
            slidesPerView: 1,
          },
          768: {
            slidesPerView: 1,
          },
          992: {
            slidesPerView: 1,
          },
          1200: {
            slidesPerView: 2,
            spaceBetween: 2,
          },
        }}
        className="heroSwiperd"
      >
        {placementImages.map((item, i) => (
          <SwiperSlide
            key={i}
            onClick={() => {
              setIndex(i);
              setOpen(true);
            }}
            style={{ cursor: "pointer" }}
          >
            <div className="video-slidej placement-banners">
              <Image
                src={typeof item === "string" ? item : item.image}
                alt="Placement"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                style={{ objectFit: "contain" }}
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <Lightbox
        open={open}
        close={() => setOpen(false)}
        index={index}
        slides={placementImages.map((item) => ({
          src: typeof item === "string" ? item : item.image,
        }))}
      />
    </section>
  );
}
