import { useState, useEffect } from "react";

import banner2 from "../../assets/banner2.jpg";
import banner3 from "../../assets/banner3.avif";
import banner4 from "../../assets/banner4.jpg";

import { Service } from "../../Components/Service/Service";

export const Home = () => {
  const images = [banner2, banner3, banner4];
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto change image every 2 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <div className="relative mt-[70px] overflow-hidden">
        {/* Slider container */}
        <div
          className="flex transition-transform duration-1000 ease-in-out"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {images.map((img, i) => (
            <img
              key={i}
              src={img}
              alt={`Banner ${i}`}
              className="w-full h-[80vh] object-cover flex-shrink-0"
            />
          ))}
        </div>

        {/* Overlay text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/30 text-center px-6">
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold text-white drop-shadow-lg">
            Discover Your Next Adventure
          </h1>
          <p className="mt-4 text-lg md:text-2xl text-gray-200 font-medium">
            Shop our latest arrivals & unleash your style
          </p>
        </div>

        {/* Dots Indicator */}
        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-3">
          {images.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              className={`w-3 h-3 rounded-full transition ${
                currentIndex === i ? "bg-white scale-125" : "bg-gray-400"
              }`}
            />
          ))}
        </div>
      </div>

      <Service />
    </>
  );
};
