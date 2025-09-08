import React, { useEffect, useState } from "react";
import { corousel_img } from "../assets/corousel_img/c_img";

const Header = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const totalSlides = corousel_img.length;

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % totalSlides);
    }, 3000);
    return () => clearInterval(interval);
  }, [totalSlides]);

  const goToSlide = (index) => setCurrentIndex(index);
  const prevSlide = () =>
    setCurrentIndex((prev) => (prev === 0 ? totalSlides - 1 : prev - 1));
  const nextSlide = () => setCurrentIndex((prev) => (prev + 1) % totalSlides);

  return (
    <div className="w-full relative mx-auto overflow-hidden rounded-lg">
      <div className="relative w-full aspect-[16/9] md:h-[640px] sm:aspect-[4/3] p-3">
        {corousel_img.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute top-0 left-0 w-full h-full transition-opacity duration-500
              ${index === currentIndex ? "opacity-100 relative" : "opacity-0"}
            `}
          >
            <img
              src={slide.image}
              alt={`slide-${index}`}
              className="w-full h-full object-cover rounded-md"
            />
          </div>
        ))}

        {/* Prev Button */}
        <button
          onClick={prevSlide}
          className="absolute top-1/2 -translate-y-1/2 left-2 md:left-3 bg-black/40 text-white text-xl md:text-2xl px-2 py-1 md:px-3 md:py-2 rounded-md cursor-pointer z-10"
        >
          ❮
        </button>

        {/* Next Button */}
        <button
          onClick={nextSlide}
          className="absolute top-1/2 -translate-y-1/2 right-2 md:right-3 bg-black/40 text-white text-xl md:text-2xl px-2 py-1 md:px-3 md:py-2 rounded-md cursor-pointer z-10"
        >
          ❯
        </button>

        {/* Dots */}
        <div className="absolute bottom-3 w-full text-center">
          {corousel_img.map((_, idx) => (
            <span
              key={idx}
              onClick={() => goToSlide(idx)}
              className={`inline-block h-2.5 w-2.5 mx-1 rounded-full cursor-pointer transition-colors duration-300 ${
                idx === currentIndex ? "bg-blue-500" : "bg-gray-400"
              }`}
            ></span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Header;
