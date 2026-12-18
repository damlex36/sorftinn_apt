
 // app/Bookings/[roomId]/page.tsx
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import ImageCarousel from "../imageCarousel";
import BookingForm from "./BookingForm";

type SearchParams = {
  checkIn?: string;
  checkOut?: string;
};

type PageParams = {
  roomId: string;
};

type DummyRoom = {
  id: number;
  room_name: string;
  price_per_night: number;
  capacity: number;
  description: string;
  images: string[];
  isAvailable: boolean;
};

const dummyRooms: DummyRoom[] = [
  {
    id: 1,
    room_name: "Deluxe Standard Room",
    price_per_night: 45000,
    capacity: 2,
    description:
      "Experience comfort and relaxation in our Deluxe Standard Room. Designed with modern furnishings, a cozy atmosphere, and essential amenities, this room is perfect for couples or solo travelers seeking a pleasant stay.",
    images: [
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=80",
    ],
    isAvailable: true,
  },
  {
    id: 2,
    room_name: "Executive Suite",
    price_per_night: 85000,
    capacity: 2,
    description:
      "Our Executive Suite offers an elevated accommodation experience with spacious interiors, elegant furnishings, and a relaxing ambiance. Ideal for business travelers and guests who appreciate extra comfort.",
    images: [
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1595576508898-0ad5c879a061?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80",
    ],
    isAvailable: true,
  },
  {
    id: 3,
    room_name: "Luxury Presidential Suite",
    price_per_night: 150000,
    capacity: 4,
    description:
      "Enjoy premium luxury in our Presidential Suite. Featuring spacious living areas, sophisticated interiors, and exceptional comfort, this suite is designed for guests seeking a memorable and exclusive stay.",
    images: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80",
    ],
    isAvailable: true,
  },
  {
    id: 4,
    room_name: "Classic Double Room",
    price_per_night: 60000,
    capacity: 2,
    description:
      "A classic and comfortable room with a welcoming atmosphere, suitable for guests looking for a convenient and relaxing accommodation experience.",
    images: [
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=80",
    ],
    isAvailable: false,
  },
  {
    id: 5,
    room_name: "Premium Family Suite",
    price_per_night: 110000,
    capacity: 4,
    description:
      "Designed for families and small groups, our Premium Family Suite offers spacious accommodation, comfortable bedding, and a relaxing environment for everyone to enjoy.",
    images: [
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
    ],
    isAvailable: true,
  },
  {
    id: 6,
    room_name: "Superior King Room",
    price_per_night: 75000,
    capacity: 2,
    description:
      "Relax in our Superior King Room, featuring a spacious king-sized bed, modern decor, and a peaceful atmosphere. Perfect for guests who value comfort and style.",
    images: [
      "https://images.unsplash.com/photo-1595576508898-0ad5c879a061?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80",
    ],
    isAvailable: true,
  },
];

export default async function RoomBookingPage({
  params,
  searchParams,
}: {
  params: Promise<PageParams>;
  searchParams: Promise<SearchParams>;
}) {
  const { roomId } = await params;
  const { checkIn, checkOut } = await searchParams;

  const checkInStr = checkIn;
  const checkOutStr = checkOut;

  // Missing dates validation
  if (!checkInStr || !checkOutStr) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center p-8">
          <h1 className="text-3xl font-bold text-red-600 mb-4">
            Missing Check-in / Check-out Dates
          </h1>

          <p className="text-gray-600 mb-6">
            Please go back and select your stay dates.
          </p>

          <Link
            href="/Bookings"
            className="inline-block bg-amber-600 text-white px-6 py-3 rounded-lg hover:bg-amber-700 transition"
          >
            Back to Rooms
          </Link>
        </div>
      </div>
    );
  }

  // Parse and validate dates
  const checkInDate = new Date(`${checkInStr}T00:00:00`);
  const checkOutDate = new Date(`${checkOutStr}T00:00:00`);

  if (
    isNaN(checkInDate.getTime()) ||
    isNaN(checkOutDate.getTime()) ||
    checkOutDate <= checkInDate
  ) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center p-8">
          <h1 className="text-3xl font-bold text-red-600 mb-4">
            Invalid Date Range
          </h1>

          <p className="text-gray-600 mb-6">
            Check-out must be after check-in. Please select valid dates.
          </p>

          <Link
            href="/Bookings"
            className="inline-block bg-amber-600 text-white px-6 py-3 rounded-lg hover:bg-amber-700 transition"
          >
            Back to Rooms
          </Link>
        </div>
      </div>
    );
  }

  // Find room from dummy data
  const room = dummyRooms.find((item) => item.id === Number(roomId));

  if (!room) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center p-8">
          <h1 className="text-3xl font-bold text-red-600 mb-4">
            Room Not Found
          </h1>

          <p className="text-gray-600 mb-6">
            The selected room could not be found.
          </p>

          <Link
            href="/Bookings"
            className="inline-block bg-amber-600 text-white px-6 py-3 rounded-lg hover:bg-amber-700 transition"
          >
            Back to Available Rooms
          </Link>
        </div>
      </div>
    );
  }

  // Check dummy availability
  if (!room.isAvailable) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center p-8">
          <h1 className="text-3xl font-bold text-red-600 mb-4">
            Room Currently Unavailable
          </h1>

          <p className="text-gray-600 mb-6">
            This room is currently booked. Please choose another room.
          </p>

          <Link
            href="/Bookings"
            className="inline-block bg-amber-600 text-white px-6 py-3 rounded-lg hover:bg-amber-700 transition"
          >
            View Available Rooms
          </Link>
        </div>
      </div>
    );
  }

  // Calculate stay duration and total price
  const nights = Math.ceil(
    (checkOutDate.getTime() - checkInDate.getTime()) /
      (1000 * 60 * 60 * 24)
  );

  const pricePerNight = room.price_per_night;
  const totalPrice = nights * pricePerNight;

  // Format dates for display
  const checkInFormatted = checkInDate.toLocaleDateString("en-GB", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const checkOutFormatted = checkOutDate.toLocaleDateString("en-GB", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sticky Header */}
      <header className="sticky top-0 z-50 bg-white border-b shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <Link
            href="/Bookings"
            className="flex items-center gap-2 text-gray-700 hover:text-black transition"
          >
            <ArrowLeft size={20} />
            <span>Back to Rooms</span>
          </Link>

          <div className="text-xl font-semibold">Sorftinn Apartment</div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-10 lg:py-16">
        <div className="grid lg:grid-cols-2 gap-12 xl:gap-16">
          {/* Left Column - Room Info */}
          <div className="space-y-8">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold mb-3">
                {room.room_name}
              </h1>

              <p className="text-xl text-emerald-600 font-semibold">
                ₦{pricePerNight.toLocaleString()}
                <span className="text-base font-normal text-gray-600">
                  {" "}
                  per night
                </span>
              </p>

              <p className="mt-2 text-gray-600">
                Capacity: {room.capacity} guests
              </p>
            </div>

            {/* Carousel */}
            <div className="rounded-2xl overflow-hidden shadow-lg">
              <ImageCarousel images={room.images} />
            </div>

            {/* Stay Summary */}
            <div className="bg-white p-6 rounded-xl border shadow-sm">
              <h3 className="text-lg font-semibold mb-4">Your Stay</h3>

              <div className="space-y-3 text-gray-700">
                <p>
                  <strong>Check-in:</strong> {checkInFormatted} (from 3:00 PM)
                </p>

                <p>
                  <strong>Check-out:</strong> {checkOutFormatted} (by 11:00 AM)
                </p>

                <p className="font-medium">
                  Duration: {nights} night{nights !== 1 ? "s" : ""}
                </p>

                <div className="pt-4 border-t">
                  <p className="text-2xl font-bold">
                    Total: ₦{totalPrice.toLocaleString()}
                  </p>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="prose max-w-none">
              <p className="text-gray-700 leading-relaxed">
                {room.description ||
                  "Comfortable and modern room with all necessary amenities for a pleasant stay."}
              </p>
            </div>
          </div>

          {/* Right Column - Booking Form */}
          <div className="lg:sticky lg:top-8 h-fit">
            <div className="bg-white p-8 rounded-2xl shadow-xl border">
              <h2 className="text-2xl font-bold mb-6">Your Details</h2>

              <BookingForm
                roomId={roomId}
                checkInStr={checkInStr}
                checkOutStr={checkOutStr}
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
