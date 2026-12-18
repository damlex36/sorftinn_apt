
"use client";

import { useState } from "react";

interface BookingFormProps {
  roomId: string;
  checkInStr: string;
  checkOutStr: string;
}

type BookingConfirmation = {
  fullName: string;
  email: string;
  phone: string;
};

export default function BookingForm({
  roomId,
  checkInStr,
  checkOutStr,
}: BookingFormProps) {
  const [confirmation, setConfirmation] =
    useState<BookingConfirmation | null>(null);

  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (formData: FormData) => {
    setError(null);
    setConfirmation(null);

    const fullName = String(formData.get("full_name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const phone = String(formData.get("phone") || "").trim();

    if (!fullName || !email || !phone) {
      setError("Please fill in all required fields.");
      return;
    }

    // Dummy booking confirmation - no backend/API request
    setConfirmation({
      fullName,
      email,
      phone,
    });
  };

  return (
    <form
      action={handleSubmit}
      className="space-y-6"
    >
      <input type="hidden" name="room" value={roomId} />
      <input type="hidden" name="check_in" value={checkInStr} />
      <input type="hidden" name="check_out" value={checkOutStr} />

      <div>
        <label
          htmlFor="full_name"
          className="block text-sm font-medium text-gray-700 mb-2"
        >
          Full Name *
        </label>

        <input
          type="text"
          id="full_name"
          name="full_name"
          required
          disabled={!!confirmation}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition disabled:bg-gray-100"
          placeholder="Eniola Adebayo"
        />
      </div>

      <div>
        <label
          htmlFor="email"
          className="block text-sm font-medium text-gray-700 mb-2"
        >
          Email *
        </label>

        <input
          type="email"
          id="email"
          name="email"
          required
          disabled={!!confirmation}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition disabled:bg-gray-100"
          placeholder="eniola@example.com"
        />
      </div>

      <div>
        <label
          htmlFor="phone"
          className="block text-sm font-medium text-gray-700 mb-2"
        >
          Phone *
        </label>

        <input
          type="tel"
          id="phone"
          name="phone"
          required
          disabled={!!confirmation}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition disabled:bg-gray-100"
          placeholder="+2348012345678"
        />
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
          {error}
        </div>
      )}

      {confirmation && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 px-4 py-5 rounded-xl">
          <h3 className="font-bold text-lg mb-2">
            Booking Confirmed!
          </h3>

          <p className="text-sm mb-3">
            Thank you, {confirmation.fullName}. Your demo booking
            has been confirmed successfully.
          </p>

          <div className="text-sm space-y-1">
            <p>
              <strong>Room ID:</strong> {roomId}
            </p>

            <p>
              <strong>Check-in:</strong> {checkInStr}
            </p>

            <p>
              <strong>Check-out:</strong> {checkOutStr}
            </p>

            <p>
              <strong>Email:</strong> {confirmation.email}
            </p>
          </div>

          <p className="mt-3 text-xs text-emerald-600">
            This is a demo confirmation. No actual reservation
            has been saved.
          </p>
        </div>
      )}

      {!confirmation && (
        <button
          type="submit"
          className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold py-4 rounded-xl transition-colors duration-200 flex items-center justify-center gap-3"
        >
          Confirm Booking
        </button>
      )}
    </form>
  );
}
