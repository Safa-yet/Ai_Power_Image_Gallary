"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Button } from "@heroui/react";

const slides = [
  {
    id: 1,
    title: "Create Stunning AI Art",
    desc: "Generate, explore and download high-quality AI images.",
    img: "https://picsum.photos/id/1015/1200/600",
  },
  {
    id: 2,
    title: "Explore Creative Worlds",
    desc: "Discover fantasy, cyberpunk, surreal and more.",
    img: "https://picsum.photos/id/1011/1200/600",
  },
  {
    id: 3,
    title: "Sell Your AI Creations",
    desc: "Upload and earn from your unique artwork.",
    img: "https://picsum.photos/id/1005/1200/600",
  },
];

export default function Banner() {
  const [current, setCurrent] = useState(0);

  // auto slide
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative w-full h-[80vh] overflow-hidden">
      
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === current ? "opacity-100 z-10" : "opacity-0"
          }`}
        >
          {/* Background Image */}
          <Image
            src={slide.img}
            alt={slide.title}
            fill
            className="object-cover"
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-black/50" />

          {/* Content */}
          <div className="relative z-20 flex h-full items-center px-6 md:px-16">
            <div className="max-w-xl text-white space-y-4 animate-fadeIn">
              <h1 className="text-4xl md:text-6xl font-bold">
                {slide.title}
              </h1>
              <p className="text-lg text-gray-200">{slide.desc}</p>
              <div className="flex gap-4">
                <Button color="primary">Explore</Button>
                <Button variant="bordered">Upload</Button>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-30">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-3 h-3 rounded-full ${
              index === current ? "bg-white" : "bg-gray-400"
            }`}
          />
        ))}
      </div>
    </section>
  );
}