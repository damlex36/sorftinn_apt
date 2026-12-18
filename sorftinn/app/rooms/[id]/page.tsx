
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  Users,
  Wifi,
  Wind,
  Tv,
  Coffee,
  Utensils,
  Shield,
  Droplet,
} from "lucide-react";
import { notFound } from "next/navigation";

/* ---------- TYPES ---------- */

type RoomImage = {
  id: number;
  image: string;
  caption: string;
};

type RoomComment = {
  id: number;
  comment: string;
  created_at: string;
  formatted_date: string;
};

type Room = {
  id: number;
  room_name: string;
  room_number: string;
  room_type: string;
  capacity: number;
  price_per_night: number;
  images: RoomImage[];
  comments: RoomComment[];
  is_available: boolean;
};

/* ---------- DUMMY ROOM DATA ---------- */

const dummyRooms: Room[] = [
  {
    id: 1,
    room_name: "Deluxe Standard Room",
    room_number: "101",
    room_type: "Standard",
    capacity: 2,
    price_per_night: 45000,
    is_available: true,
    images: [
      {
        id: 1,
        image:
          "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1600&q=80",
        caption: "Elegant deluxe standard room",
      },
      {
        id: 2,
        image:
          "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1000&q=80",
        caption: "Comfortable bedroom interior",
      },
      {
        id: 3,
        image:
          "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1000&q=80",
        caption: "Modern room interior",
      },
    ],
    comments: [
      {
        id: 1,
        comment:
          "Enjoy a comfortable and relaxing stay in our beautifully furnished Deluxe Standard Room. Designed with modern elegance and convenience, this room is perfect for couples and solo travelers seeking a peaceful retreat.",
        created_at: "",
        formatted_date: "",
      },
    ],
  },

  {
    id: 2,
    room_name: "Executive Suite",
    room_number: "202",
    room_type: "Executive",
    capacity: 2,
    price_per_night: 85000,
    is_available: true,
    images: [
      {
        id: 1,
        image:
          "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1600&q=80",
        caption: "Executive suite",
      },
      {
        id: 2,
        image:
          "https://images.unsplash.com/photo-1595576508898-0ad5c879a061?auto=format&fit=crop&w=1000&q=80",
        caption: "Executive bedroom",
      },
      {
        id: 3,
        image:
          "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1000&q=80",
        caption: "Luxury interior",
      },
    ],
    comments: [
      {
        id: 1,
        comment:
          "Experience elevated comfort in our Executive Suite, featuring refined interiors, premium furnishings, and an atmosphere designed for relaxation and productivity.",
        created_at: "",
        formatted_date: "",
      },
    ],
  },

  {
    id: 3,
    room_name: "Luxury Presidential Suite",
    room_number: "301",
    room_type: "Presidential",
    capacity: 4,
    price_per_night: 150000,
    is_available: true,
    images: [
      {
        id: 1,
        image:
          "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1600&q=80",
        caption: "Presidential suite",
      },
      {
        id: 2,
        image:
          "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1000&q=80",
        caption: "Presidential interior",
      },
      {
        id: 3,
        image:
          "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1000&q=80",
        caption: "Luxury bedroom",
      },
    ],
    comments: [
      {
        id: 1,
        comment:
          "Our Presidential Suite offers an exceptional hospitality experience with spacious interiors, luxurious furnishings, and premium comfort for families and distinguished guests.",
        created_at: "",
        formatted_date: "",
      },
    ],
  },

  {
    id: 4,
    room_name: "Classic Double Room",
    room_number: "104",
    room_type: "Double",
    capacity: 2,
    price_per_night: 60000,
    is_available: false,
    images: [
      {
        id: 1,
        image:
          "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1600&q=80",
        caption: "Classic double room",
      },
      {
        id: 2,
        image:
          "https://images.unsplash.com/photo-1595576508898-0ad5c879a061?auto=format&fit=crop&w=1000&q=80",
        caption: "Double room interior",
      },
      {
        id: 3,
        image:
          "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1000&q=80",
        caption: "Bedroom details",
      },
    ],
    comments: [
      {
        id: 1,
        comment:
          "Our Classic Double Room combines timeless design with practical comfort. It is an excellent choice for guests looking for a welcoming and relaxing hotel experience.",
        created_at: "",
        formatted_date: "",
      },
    ],
  },

  {
    id: 5,
    room_name: "Premium Family Suite",
    room_number: "205",
    room_type: "Family",
    capacity: 4,
    price_per_night: 110000,
    is_available: true,
    images: [
      {
        id: 1,
        image:
          "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1600&q=80",
        caption: "Premium family suite",
      },
      {
        id: 2,
        image:
          "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1000&q=80",
        caption: "Family suite interior",
      },
      {
        id: 3,
        image:
          "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1000&q=80",
        caption: "Comfortable family bedroom",
      },
    ],
    comments: [
      {
        id: 1,
        comment:
          "Designed with families in mind, our Premium Family Suite offers generous space, inviting interiors, and a comfortable environment for memorable stays.",
        created_at: "",
        formatted_date: "",
      },
    ],
  },

  {
    id: 6,
    room_name: "Superior King Room",
    room_number: "106",
    room_type: "King",
    capacity: 2,
    price_per_night: 75000,
    is_available: true,
    images: [
      {
        id: 1,
        image:
          "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1600&q=80",
        caption: "Superior king room",
      },
      {
        id: 2,
        image:
          "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1000&q=80",
        caption: "King bedroom",
      },
      {
        id: 3,
        image:
          "https://images.unsplash.com/photo-1595576508898-0ad5c879a061?auto=format&fit=crop&w=1000&q=80",
        caption: "Modern room design",
      },
    ],
    comments: [
      {
        id: 1,
        comment:
          "Relax in our Superior King Room, featuring a spacious king-size bed, elegant décor, and carefully selected amenities for a restful and luxurious experience.",
        created_at: "",
        formatted_date: "",
      },
    ],
  },
];

/* ---------- PAGE ---------- */

export default async function RoomDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const room = dummyRooms.find((item) => item.id === Number(id));

  if (!room) {
    notFound();
  }

  const images =
    room.images.length > 0
      ? room.images.map((img) => img.image)
      : ["/fallback-room.jpg"];

  const price = room.price_per_night;

  return (
    <div className="bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 md:py-12">

        {/* BACK */}

        <Link
          href="/#rooms"
          className="inline-flex items-center gap-2 text-gray-600 hover:text-orange-500 transition mb-8 md:mb-10"
        >
          <ArrowLeft size={18} />
          Back to rooms
        </Link>

        {/* HERO IMAGE */}

        <div className="relative h-[55vh] min-h-[350px] md:h-[60vh] md:min-h-[420px] rounded-2xl md:rounded-3xl overflow-hidden shadow-xl mb-12 md:mb-16">

          <Image
            src={images[0]}
            alt={room.room_name}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 1280px"
            className="object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

          {/* HERO CONTENT */}

          <div className="absolute bottom-6 left-5 md:bottom-10 md:left-10 text-white max-w-xl">
            <p className="uppercase tracking-widest text-xs md:text-sm opacity-80 mb-3">
              Luxury Room
            </p>

            <h1 className="text-3xl md:text-5xl font-semibold mb-3 md:mb-4">
              {room.room_name}
            </h1>

            <p className="text-sm md:text-lg opacity-90">
              Refined comfort designed for unforgettable stays.
            </p>
          </div>

          {/* PRICE */}

          <div className="absolute bottom-6 right-5 md:bottom-10 md:right-10 bg-white/95 backdrop-blur px-4 py-3 md:px-6 md:py-4 rounded-xl md:rounded-2xl shadow-xl">
            <p className="text-xs md:text-sm text-gray-500">From</p>

            <p className="text-xl md:text-3xl font-bold text-orange-600">
              ₦{price.toLocaleString()}
            </p>

            <p className="text-xs text-gray-500">per night</p>
          </div>
        </div>

        {/* LAYOUT */}

        <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">

          {/* LEFT CONTENT */}

          <div className="lg:col-span-2">

            {/* SUMMARY STRIP */}

            <div className="flex flex-wrap gap-6 md:gap-10 border-y py-6 md:py-8 mb-10 md:mb-14 text-gray-700">

              <div>
                <p className="text-sm text-gray-500">Guests</p>

                <p className="font-semibold text-lg">
                  {room.capacity}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Room Type</p>

                <p className="font-semibold text-lg capitalize">
                  {room.room_type}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Room No.</p>

                <p className="font-semibold text-lg">
                  #{room.room_number}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Status</p>

                <p
                  className={`font-semibold text-lg ${
                    room.is_available
                      ? "text-green-600"
                      : "text-red-500"
                  }`}
                >
                  {room.is_available ? "Available" : "Booked"}
                </p>
              </div>
            </div>

            {/* THUMBNAILS */}

            {images.length > 1 && (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 md:gap-4 mb-12 md:mb-16">
                {images.slice(1, 4).map((img, i) => (
                  <div
                    key={i}
                    className="relative aspect-square rounded-xl overflow-hidden"
                  >
                    <Image
                      src={img}
                      alt={room.images[i + 1]?.caption || "Room view"}
                      fill
                      sizes="(max-width: 640px) 50vw, 33vw"
                      className="object-cover hover:scale-110 transition duration-500"
                    />
                  </div>
                ))}
              </div>
            )}

            {/* ABOUT */}

            <div className="mb-12 md:mb-16">
              <h2 className="text-2xl font-semibold mb-6">
                About this room
              </h2>

              {room.comments.length > 0 ? (
                <div className="space-y-5 text-gray-700 leading-relaxed">
                  {room.comments.map((c) => (
                    <p key={c.id}>{c.comment}</p>
                  ))}
                </div>
              ) : (
                <p className="text-gray-600 leading-relaxed">
                  Enjoy a luxurious stay in our beautifully designed{" "}
                  {room.room_type} room. Perfect for{" "}
                  {room.capacity === 1
                    ? "solo travelers"
                    : room.capacity === 2
                    ? "couples"
                    : "families and groups"}{" "}
                  seeking comfort, tranquility, and modern elegance.
                </p>
              )}
            </div>

            {/* AMENITIES */}

            <div className="mb-12 md:mb-16">
              <h2 className="text-2xl font-semibold mb-8">
                Amenities
              </h2>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-y-6 gap-x-4 text-gray-700">

                <div className="flex items-center gap-3">
                  <Wifi size={20} className="text-orange-500" />
                  Free WiFi
                </div>

                <div className="flex items-center gap-3">
                  <Wind size={20} className="text-orange-500" />
                  Air Conditioning
                </div>

                <div className="flex items-center gap-3">
                  <Tv size={20} className="text-orange-500" />
                  Smart TV
                </div>

                <div className="flex items-center gap-3">
                  <Coffee size={20} className="text-orange-500" />
                  Coffee Machine
                </div>

                <div className="flex items-center gap-3">
                  <Utensils size={20} className="text-orange-500" />
                  Mini Bar
                </div>

                <div className="flex items-center gap-3">
                  <Droplet size={20} className="text-orange-500" />
                  Rain Shower
                </div>

                <div className="flex items-center gap-3">
                  <Shield size={20} className="text-orange-500" />
                  Safe
                </div>

                <div className="flex items-center gap-3">
                  <Users size={20} className="text-orange-500" />
                  Concierge
                </div>

              </div>
            </div>
          </div>

          {/* BOOKING PANEL */}

          <div>
            <div className="bg-white border rounded-2xl md:rounded-3xl shadow-xl p-6 md:p-8 lg:sticky lg:top-10">

              <p className="text-gray-500 text-sm mb-2">
                Starting from
              </p>

              <p className="text-3xl md:text-4xl font-bold text-orange-600 mb-6">
                ₦{price.toLocaleString()}

                <span className="text-base text-gray-500">
                  {" "}
                  / night
                </span>
              </p>

              {/* RESERVE BUTTON */}

              {room.is_available ? (
                <Link
                  href={`/#booking?room=${room.id}`}
                  className="block w-full text-center bg-orange-500 hover:bg-orange-600 text-white py-4 rounded-xl font-semibold transition"
                >
                  Reserve Now
                </Link>
              ) : (
                <button
                  type="button"
                  disabled
                  className="w-full bg-gray-400 text-white py-4 rounded-xl font-semibold cursor-not-allowed"
                >
                  Room Unavailable
                </button>
              )}

              {/* BOOKING BENEFITS */}

              <div className="mt-6 text-sm text-gray-500 space-y-3">
                <p>✔ Free cancellation</p>
                <p>✔ No prepayment needed</p>
                <p>✔ Instant confirmation</p>
              </div>

              {/* AVAILABILITY NOTICE */}

              <div
                className={`mt-6 p-4 rounded-xl text-sm ${
                  room.is_available
                    ? "bg-green-50 text-green-700"
                    : "bg-red-50 text-red-700"
                }`}
              >
                {room.is_available
                  ? "This room is currently available for reservation."
                  : "This room is currently booked. Please explore our other rooms."}
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
