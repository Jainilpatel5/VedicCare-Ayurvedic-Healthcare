import { useState } from "react";

const BookAppointment = () => {
  const [date, setDate] = useState("");
  const [slot, setSlot] = useState("");
  const [mode, setMode] = useState("Video");

  const availableSlots = [
    "9:00 AM",
    "10:30 AM",
    "12:00 PM",
    "3:00 PM",
    "5:30 PM",
  ];

  const handleBooking = (e) => {
    e.preventDefault();

    if (!date || !slot) {
      alert("Please select date and time slot");
      return;
    }

    alert(
      `Appointment booked successfully!\n\nDate: ${date}\nTime: ${slot}\nMode: ${mode}`
    );
  };

  return (
    <>
      {/* ================= HEADER ================= */}
      <section className="bg-teal-50">
        <div className="container py-16">
          <h1 className="text-3xl font-bold text-teal-800">
            Book Appointment
          </h1>
          <p className="mt-2 text-gray-600">
            Select your preferred date and consultation slot.
          </p>
        </div>
      </section>

      {/* ================= BOOKING FORM ================= */}
      <section className="section">
        <div className="container max-w-xl">
          <form onSubmit={handleBooking} className="card p-8 space-y-6">
            {/* Date */}
            <div>
              <label className="label">Select Date</label>
              <input
                type="date"
                className="input"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </div>

            {/* Slots */}
            <div>
              <label className="label">Available Time Slots</label>
              <div className="grid grid-cols-2 gap-3 mt-2">
                {availableSlots.map((time) => (
                  <button
                    type="button"
                    key={time}
                    onClick={() => setSlot(time)}
                    className={`border rounded-lg px-3 py-2 text-sm ${
                      slot === time
                        ? "border-teal-600 bg-teal-50 text-teal-700"
                        : "border-gray-300 text-gray-600"
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>

            {/* Mode */}
            <div>
              <label className="label">Consultation Mode</label>
              <select
                className="input"
                value={mode}
                onChange={(e) => setMode(e.target.value)}
              >
                <option>Video</option>
                <option>Voice</option>
                <option>Chat</option>
              </select>
            </div>

            <button type="submit" className="btn-primary w-full">
              Confirm Booking
            </button>
          </form>
        </div>
      </section>
    </>
  );
};

export default BookAppointment;
