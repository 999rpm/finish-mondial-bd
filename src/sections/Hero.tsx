"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

const images = ["/hero/slide-1.jpg", "/hero/slide-2.jpg", "/hero/slide-3.jpg"];

export default function Hero() {
  const [currentImage, setCurrentImage] = useState(0);
  const [scrollOffset, setScrollOffset] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrollOffset(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      id="hero"
      className="w-full h-screen bg-black relative overflow-hidden"
    >
      {images.map((src, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentImage ? "opacity-100" : "opacity-0"
          }`}
        >
          <Image
            src={src}
            alt={`Slide ${index + 1}`}
            fill
            className="object-cover w-full h-full"
            priority={index === 0}
          />
          <div className="absolute inset-0 bg-black/60" />
        </div>
      ))}

      <div className="relative z-10 flex flex-col items-center justify-center h-full px-4 text-center sm:px-6 lg:px-8">
        <div
          style={{
            transform: `translateY(${scrollOffset * 0.7}px)`,
            opacity: Math.max(0, 1 - scrollOffset / 600),
            filter: `blur(${Math.min(20, scrollOffset / 40)}px)`,
          }}
          className="will-change-transform"
        >
          <span className="block mb-4 text-sm font-bold tracking-widest text-lime-300 uppercase sm:text-base md:mb-6">
            Lorem Ipsum Dolor Sit Amet
          </span>

          <h1 className="max-w-4xl mx-auto mb-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
            Lorem Ipsum Dolor Sit Amet, Consectetur
          </h1>

          <p className="max-w-2xl mx-auto mb-10 text-lg text-gray-200 sm:text-xl md:text-2xl font-light">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>

          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
            <button className="px-8 py-3 text-lg font-semibold text-white transition-colors bg-lime-600 rounded-full hover:bg-lime-700">
              Donate Now
            </button>
            <button className="px-8 py-3 text-lg font-semibold text-white transition-colors border-2 border-white rounded-full hover:bg-white hover:text-black">
              Our Mission
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
