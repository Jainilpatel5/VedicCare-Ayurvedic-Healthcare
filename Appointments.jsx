const Appointments = () => {
  // Mock appointment data
  const appointments = [
    {
      id: 1,
      doctor: "Dr. Ananya Joshi",
      date: "10 Apr 2025",
      time: "10:00 AM",
      mode: "Video",
      status: "Upcoming",
    },
    {
      id: 2,
      doctor: "Dr. Rahul Mehta",
      date: "02 Apr 2025",
      time: "3:00 PM",
      mode: "Chat",
      status: "Completed",
    },
    {
      id: 3,
      doctor: "Dr. Kavita Nair",
      date: "28 Mar 2025",
      time: "1:00 PM",
      mode: "Voice",
      status: "Cancelled",
    },
  ];

  const handleAction = (action) => {
    alert(`${action} feature will be available soon.`);
  };

  return (
    <>
      {/* ================= HEADER ================= */}
      <section className="bg-teal-50">
        <div className="container py-16">
          <h1 className="text-3xl font-bold text-teal-800">
            My Appointments
          </h1>
          <p className="mt-2 text-gray-600">
            View and manage your consultation history.
          </p>
        </div>
      </section>

      {/* ================= APPOINTMENTS LIST ================= */}
      <section className="section">
        <div className="container">
          <div className="space-y-4">
            {appointments.map((appt) => (
              <div
                key={appt.id}
                className="card p-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4"
              >
                <div>
                  <p className="font-semibold">{appt.doctor}</p>
                  <p className="text-sm text-gray-600">
                    {appt.date} · {appt.time}
                  </p>
                  <p className="text-sm text-gray-500">
                    Mode: {appt.mode}
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <span
                    className={`text-sm font-medium ${
                      appt.status === "Upcoming"
                        ? "text-emerald-600"
                        : appt.status === "Completed"
                        ? "text-teal-600"
                        : "text-red-500"
                    }`}
                  >
                    {appt.status}
                  </span>

                  {appt.status === "Upcoming" && (
                    <>
                      <button
                        onClick={() => handleAction("Reschedule")}
                        className="text-sm text-teal-600 hover:underline"
                      >
                        Reschedule
                      </button>
                      <button
                        onClick={() => handleAction("Cancel")}
                        className="text-sm text-red-500 hover:underline"
                      >
                        Cancel
                      </button>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Appointments;
