
"use client";

import RoomCard from "./roomCard";
import ImagePreloader from "../components/ImagePreloader";
import { useRef } from "react";
import { Sparkles, ChevronLeft, ChevronRight } from "lucide-react";

/* ---------- TYPES ---------- */

type Room = {
  id: number;
  name: string;
  price: number;
  description: string;
  images: string[];
  maxOccupancy: number;
  isAvailable: boolean;
};

/* ---------- DUMMY ROOM DATA ---------- */

const dummyRooms: Room[] = [
  {
    id: 1,
    name: "Deluxe Standard Room",
    price: 45000,
    description: "Standard room - Room #101",
    images: [
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1000&q=80",
    ],
    maxOccupancy: 2,
    isAvailable: true,
  },
  {
    id: 2,
    name: "Executive Suite",
    price: 85000,
    description: "Executive room - Room #202",
    images: [
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1000&q=80",
    ],
    maxOccupancy: 2,
    isAvailable: true,
  },
  {
    id: 3,
    name: "Luxury Presidential Suite",
    price: 150000,
    description: "Presidential suite - Room #301",
    images: [
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1000&q=80",
    ],
    maxOccupancy: 4,
    isAvailable: true,
  },
  {
    id: 4,
    name: "Classic Double Room",
    price: 60000,
    description: "Double room - Room #104",
    images: [
      "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1000&q=80",
    ],
    maxOccupancy: 2,
    isAvailable: true,
  },
  {
    id: 5,
    name: "Premium Family Suite",
    price: 110000,
    description: "Family suite - Room #205",
    images: [
      "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1000&q=80",
    ],
    maxOccupancy: 4,
    isAvailable: true,
  },
  {
    id: 6,
    name: "Superior King Room",
    price: 75000,
    description: "King room - Room #106",
    images: [
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1000&q=80",
    ],
    maxOccupancy: 2,
    isAvailable: true,
  },
];

/* ---------- COMPONENT ---------- */

export default function RoomsPage() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const allImages = dummyRooms.flatMap((room) => room.images);

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;

    const scrollAmount = 420;

    scrollRef.current.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <section id="rooms" className="bg-white py-20 overflow-hidden">
      <ImagePreloader images={allImages} />

      <div className="max-w-7xl mx-auto px-6 relative">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-orange-50 px-4 py-2 rounded-full mb-4">
            <Sparkles className="w-4 h-4 text-orange-500" />

            <span className="text-sm font-medium text-orange-600">
              Luxury Collection
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Rooms & Suites
          </h2>

          <p className="text-gray-600 text-lg">
            Discover refined comfort and timeless elegance in our
            curated selection of premium rooms.
          </p>
        </div>

        {/* Scroll Area */}
        <div className="relative">
          {/* Left Arrow */}
          <button
            type="button"
            onClick={() => scroll("left")}
            aria-label="Scroll rooms left"
            className="hidden md:flex absolute left-2 top-1/2 -translate-y-1/2 z-20 w-11 h-11 bg-white rounded-full shadow-xl items-center justify-center hover:bg-orange-500 hover:text-white transition-all duration-300"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Right Arrow */}
          <button
            type="button"
            onClick={() => scroll("right")}
            aria-label="Scroll rooms right"
            className="hidden md:flex absolute right-2 top-1/2 -translate-y-1/2 z-20 w-11 h-11 bg-white rounded-full shadow-xl items-center justify-center hover:bg-orange-500 hover:text-white transition-all duration-300"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Room Cards */}
          <div
            ref={scrollRef}
            className="flex gap-8 overflow-x-auto scrollbar-hide pb-8 snap-x snap-mandatory"
          >
            {dummyRooms.map((room) => (
              <div
                key={room.id}
                className="flex-none w-[320px] md:w-[400px] snap-start"
              >
                <RoomCard room={room} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Hide Scrollbar */}
      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }

        .scrollbar-hide {
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
}
