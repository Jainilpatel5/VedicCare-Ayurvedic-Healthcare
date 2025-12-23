import { useState } from "react";

const Schedule = () => {
  const [days, setDays] = useState({
    Monday: true,
    Tuesday: true,
    Wednesday: true,
    Thursday: true,
    Friday: true,
    Saturday: false,
    Sunday: false,
  });

  const [slots, setSlots] = useState([
    "9:00 AM",
    "11:00 AM",
    "2:00 PM",
    "5:00 PM",
  ]);

  const toggleDay = (day) => {
    setDays({ ...days, [day]: !days[day] });
  };

  const addSlot = () => {
    const newSlot = prompt("Enter time slot (e.g., 6:30 PM)");
    if (newSlot) setSlots([...slots, newSlot]);
  };

  const removeSlot = (slot) => {
    setSlots(slots.filter((s) => s !== slot));
  };

  const handleSave = () => {
    alert("Schedule updated successfully (Demo).");
  };

  return (
    <>
      {/* ================= HEADER ================= */}
      <section className="bg-teal-50">
        <div className="container py-16">
          <h1 className="text-3xl font-bold text-teal-800">
            Manage Schedule
          </h1>
          <p className="mt-2 text-gray-600">
            Set your availability and consultation slots.
          </p>
        </div>
      </section>

      {/* ================= SCHEDULE ================= */}
      <section className="section">
        <div className="container max-w-3xl space-y-10">
          {/* Working Days */}
          <div className="card p-6">
            <h2 className="text-xl font-semibold text-teal-700 mb-4">
              Working Days
            </h2>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {Object.keys(days).map((day) => (
                <button
                  key={day}
                  onClick={() => toggleDay(day)}
                  className={`border rounded-lg px-3 py-2 text-sm ${
                    days[day]
                      ? "bg-teal-50 border-teal-600 text-teal-700"
                      : "border-gray-300 text-gray-600"
                  }`}
                >
                  {day}
                </button>
              ))}
            </div>
          </div>

          {/* Time Slots */}
          <div className="card p-6">
            <h2 className="text-xl font-semibold text-teal-700 mb-4">
              Consultation Slots
            </h2>

            <div className="flex flex-wrap gap-3 mb-4">
              {slots.map((slot) => (
                <div
                  key={slot}
                  className="flex items-center gap-2 border border-gray-300 rounded-lg px-3 py-2 text-sm"
                >
                  <span>{slot}</span>
                  <button
                    onClick={() => removeSlot(slot)}
                    className="text-red-500 font-bold"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>

            <button
              onClick={addSlot}
              className="btn-secondary text-sm"
            >
              + Add Slot
            </button>
          </div>

          <button onClick={handleSave} className="btn-primary w-full">
            Save Schedule
          </button>
        </div>
      </section>
    </>
  );
};

export default Schedule;
