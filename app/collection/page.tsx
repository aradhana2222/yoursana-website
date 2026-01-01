"use client";
import Image from "next/image";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

type ProductOption = {
  color: string;
  label: string;
  images: string[];
};

type Product = {
  name: string;
  desc: string;
  price?: string;
  options: ProductOption[];
};

const products: Product[] = [
  {
    name: "Cropped Bow Top",
    desc: "Cute meets fit · Bow accent · Perfect for flex & chill",
    price: "400rs",
    options: [
      {
        color: "black",
        label: "Black",
        images: ["/images/bow-front.png", "/images/bow-black-back.png"],
      },
      {
        color: "#FFB6C1",
        label: "Pink",
        images: ["/images/bow-pink.png", "/images/bow-pink-back.png"],
      },
    ],
  },
  {
    name: "Cropped Cat Top",
    desc: "Purrfectly cropped · Fun kitty design · Vibe up your workout",
    price: "400rs",
    options: [
      {
        color: "black",
        label: "Black",
        images: ["/images/cat-front.png", "/images/cat-black-back.png"],
      },
      {
        color: "#FFB6C1",
        label: "Pink",
        images: ["/images/cat-pink.png", "/images/cat-pink-back.png"],
      },
    ],
  },
  {
    name: "Flow Jersey Top",
    desc: "Soft jersey vibes · Moves with you · Gym-to-street ready",
    price: "300rs",
    options: [
      {
        color: "#FFB6C1",
        label: "Pink",
        images: ["/images/jersey1.png", "/images/jersey1-back.png"],
      },
    ],
    
  },
   {
    name: "Flow Jersey Top",
    desc: "Soft jersey vibes · Moves with you · Gym-to-street ready",
    price: "300rs",
    options: [
      {
        color: "black",
        label: "Black",
        images: ["/images/jersey2.png"],
      },
    ],
    
  },
  
];

function ProductCard({ product }: { product: Product }) {
  const [selectedColor, setSelectedColor] = useState(0);
  const [currentImage, setCurrentImage] = useState(0);

  const currentOption = product.options[selectedColor];
  const totalImages = currentOption.images.length;

  const nextImage = () =>
    setCurrentImage((prev) => (prev + 1) % totalImages);
  const prevImage = () =>
    setCurrentImage((prev) => (prev - 1 + totalImages) % totalImages);

  const handleColorChange = (index: number) => {
    setSelectedColor(index);
    setCurrentImage(0);
  };

  return (
    
    <div className="group rounded-xl overflow-hidden bg-gray-900 shadow-sm hover:shadow-md transition-shadow duration-300">
      
      {/* Image Section */}
      <div className="relative w-full aspect-square bg-gray-800">
        <Image
          src={currentOption.images[currentImage]}
          alt={`${product.name} - ${currentOption.label}`}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
        />

        {totalImages > 1 && (
          <>
            <button
              onClick={prevImage}
              className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/40 p-1 rounded-full opacity-0 group-hover:opacity-100 transition"
            >
              <ChevronLeft className="w-4 h-4 text-white" />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/40 p-1 rounded-full opacity-0 group-hover:opacity-100 transition"
            >
              <ChevronRight className="w-4 h-4 text-white" />
            </button>
          </>
        )}
      </div>

      {/* PINK DETAILS SECTION */}
<div className="p-4 bg-gradient-to-br from-[var(--color-babyPink)] via-[#ffd6e4] to-[#ffeaf1]">
        <h2 className="text-lg font-[--font-serif] text-black mb-1">
          {product.name}
        </h2>

        <p className="text-xs text-black/70 mb-3">
          {product.desc}
        </p>

        <div className="flex items-center justify-between">
          {/* Color Swatches */}
          <div className="flex gap-2">
            {product.options.map((option, idx) => (
              <button
                key={idx}
                onClick={() => handleColorChange(idx)}
                className={`w-6 h-6 rounded-full transition-all ${
                  selectedColor === idx
                    ? "ring-2 ring-black scale-110"
                    : "hover:scale-105"
                }`}
                style={{ backgroundColor: option.color }}
              />
            ))}
          </div>

          {/* Price */}
          {product.price && (
            <span className="text-sm font-semibold text-black">
              {product.price}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Collection() {
  return (
    <main className="min-h-screen bg-[var(--color-deepBlack)] px-6 md:px-12 py-24 text-[var(--color-babyPink)]">
      <h1 className="text-4xl sm:text-5xl font-[--font-serif] mb-10 text-[var(--color-babyPink)]">
        Collection
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product, i) => (
          <ProductCard key={i} product={product} />
        ))}
      </div>
    </main>
  );
}
