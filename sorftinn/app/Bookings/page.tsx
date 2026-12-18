
/**
 * SorftInn Hotel App
 * © 2026 Damola
 * Licensed under MIT
 */

// app/Bookings/page.tsx

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import ImageCarousel from "./imageCarousel";

/* ---------- TYPES ---------- */

interface Room {
  id: number;
  name: string;
  price: number;
  description: string | null;
  images: string[];
  maxOccupancy: number;
  isAvailable: boolean;
}

/* ---------- DUMMY ROOM DATA ---------- */

const dummyRooms: Room[] = [
  {
    id: 1,
    name: "Deluxe Standard Room",
    price: 45000,
    description:
      "Enjoy a comfortable and relaxing stay in our beautifully furnished Deluxe Standard Room. Designed with modern elegance and convenience.",
    images: [
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80",
    ],
    maxOccupancy: 2,
    isAvailable: true,
  },
  {
    id: 2,
    name: "Executive Suite",
    price: 85000,
    description:
      "Experience elevated comfort in our Executive Suite, featuring refined interiors, premium furnishings, and an atmosphere designed for relaxation.",
    images: [
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1595576508898-0ad5c879a061?auto=format&fit=crop&w=1200&q=80",
    ],
    maxOccupancy: 2,
    isAvailable: true,
  },
  {
    id: 3,
    name: "Luxury Presidential Suite",
    price: 150000,
    description:
      "Our Presidential Suite offers an exceptional hospitality experience with spacious interiors, luxurious furnishings, and premium comfort.",
    images: [
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80",
    ],
    maxOccupancy: 4,
    isAvailable: true,
  },
  {
    id: 4,
    name: "Classic Double Room",
    price: 60000,
    description:
      "Our Classic Double Room combines timeless design with practical comfort for a welcoming and relaxing hotel experience.",
    images: [
      "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1595576508898-0ad5c879a061?auto=format&fit=crop&w=1200&q=80",
    ],
    maxOccupancy: 2,
    isAvailable: false,
  },
  {
    id: 5,
    name: "Premium Family Suite",
    price: 110000,
    description:
      "Designed with families in mind, our Premium Family Suite offers generous space, inviting interiors, and a comfortable environment.",
    images: [
      "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80",
    ],
    maxOccupancy: 4,
    isAvailable: true,
  },
  {
    id: 6,
    name: "Superior King Room",
    price: 75000,
    description:
      "Relax in our Superior King Room, featuring a spacious king-size bed, elegant décor, and carefully selected amenities.",
    images: [
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=80",
    ],
    maxOccupancy: 2,
    isAvailable: true,
  },
];

/* ---------- PAGE ---------- */

export default async function BookingsPage({
  searchParams,
}: {
  searchParams: Promise<{
    checkIn?: string;
    checkOut?: string;
  }>;
}) {
  const params = await searchParams;

  const checkInStr = params.checkIn;
  const checkOutStr = params.checkOut;

  let checkIn: Date | null = null;
  let checkOut: Date | null = null;

  if (checkInStr && checkOutStr) {
    checkIn = new Date(`${checkInStr}T00:00:00`);
    checkOut = new Date(`${checkOutStr}T00:00:00`);
  }

  /* ---------- DATE VALIDATION ---------- */

  if (
    !checkIn ||
    !checkOut ||
    isNaN(checkIn.getTime()) ||
    isNaN(checkOut.getTime()) ||
    checkOut <= checkIn
  ) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6">
        <h1 className="text-3xl font-bold text-red-600 mb-4">
          Invalid or missing dates
        </h1>

        <p className="text-gray-600 mb-8 text-center max-w-md">
          Please go back and select valid check-in and check-out dates.
        </p>

        <Link
          href="/"
          className="flex items-center gap-2 bg-amber-600 text-white px-6 py-3 rounded-xl hover:bg-amber-700 transition"
        >
          <ArrowLeft size={20} />
          Back to Home
        </Link>
      </div>
    );
  }

  /* ---------- CALCULATE NIGHTS ---------- */

  const nights = Math.round(
    (checkOut.getTime() - checkIn.getTime()) /
      (1000 * 60 * 60 * 24)
  );

  /* ---------- FORMAT DATES ---------- */

  const formatDate = (date: Date) =>
    date.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
      year: "numeric",
    });

  /* ---------- DUMMY AVAILABILITY ---------- */

  const availableRooms = dummyRooms.filter(
    (room) => room.isAvailable
  );

  /* ---------- RENDER ---------- */

  return (
    <div className="min-h-screen bg-gray-50">

      {/* HEADER */}

      <header className="sticky top-0 z-50 bg-white border-b shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex justify-between items-center">

          <Link
            href="/"
            className="flex items-center gap-2 text-gray-700 hover:text-black transition"
          >
            <ArrowLeft size={20} />
            <span>Back to Home</span>
          </Link>

          <div className="text-lg md:text-xl font-semibold text-gray-900">
            Sorftinn Apartment
          </div>

        </div>
      </header>

      {/* MAIN CONTENT */}

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-10 md:py-12">

        {/* PAGE HEADING */}

        <div className="text-center mb-12">

          <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
            Available Rooms
          </h1>

          <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
            For your stay from{" "}
            <strong>{formatDate(checkIn)}</strong> to{" "}
            <strong>{formatDate(checkOut)}</strong>{" "}
            ({nights} night{nights !== 1 ? "s" : ""})
          </p>

        </div>

        {/* EMPTY STATE */}

        {availableRooms.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl shadow-sm">

            <h2 className="text-2xl font-semibold text-gray-700 mb-4">
              No rooms available for these dates
            </h2>

            <p className="text-gray-500 mb-6">
              Try adjusting your dates or check back later.
            </p>

            <Link
              href="/"
              className="inline-flex items-center gap-2 bg-amber-600 text-white px-8 py-4 rounded-xl hover:bg-amber-700 transition"
            >
              <ArrowLeft size={20} />
              Change Dates
            </Link>

          </div>
        ) : (

          /* ROOM GRID */

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

            {availableRooms.map((room) => (

              <div
                key={room.id}
                className="bg-white rounded-2xl overflow-hidden border border-gray-200 hover:shadow-2xl hover:border-amber-200 transition-all duration-300 flex flex-col"
              >

                {/* IMAGE CAROUSEL */}

                <ImageCarousel images={room.images} />

                {/* ROOM INFORMATION */}

                <div className="p-5 md:p-6 flex flex-col grow">

                  {/* NAME AND PRICE */}

                  <div className="flex justify-between items-start gap-4 mb-3">

                    <h2 className="text-xl md:text-2xl font-bold text-gray-900">
                      {room.name}
                    </h2>

                    <div className="text-right shrink-0">

                      <span className="text-xl md:text-2xl font-bold text-emerald-600">
                        ₦{Math.round(room.price).toLocaleString()}
                      </span>

                      <span className="text-sm text-gray-500 block">
                        per night
                      </span>

                    </div>

                  </div>

                  {/* CAPACITY AND STATUS */}

                  <div className="flex items-center gap-3 mb-4 flex-wrap">

                    <span className="text-sm font-medium text-gray-700">
                      Max guests: {room.maxOccupancy}
                    </span>

                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      Available
                    </span>

                  </div>

                  {/* DESCRIPTION */}

                  {room.description && (
                    <p className="text-gray-600 mb-6 line-clamp-3 leading-relaxed">
                      {room.description}
                    </p>
                  )}

                  {/* SELECT ROOM BUTTON */}

                  <div className="mt-auto">

                    <Link
                      href={`/Bookings/${room.id}?checkIn=${encodeURIComponent(
                        checkInStr!
                      )}&checkOut=${encodeURIComponent(
                        checkOutStr!
                      )}`}
                      className="block w-full bg-amber-600 hover:bg-amber-700 text-white py-3 rounded-xl font-medium text-center transition-colors"
                    >
                      Select & Book Room
                    </Link>

                  </div>

                </div>

              </div>

            ))}

          </div>
        )}

      </main>
    </div>
  );
}

/**
 * SorftInn Hotel App
 * © 2026 Damola
 * Licensed under MIT
 */
