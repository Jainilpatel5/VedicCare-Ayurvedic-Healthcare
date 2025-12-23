const AppointmentsAdmin = () => {
  const appointments = [
    {
      id: 1,
      patient: "Amit Patel",
      doctor: "Dr. Ananya Joshi",
      date: "10 Apr 2025",
      time: "10:00 AM",
      mode: "Video",
      status: "Completed",
    },
    {
      id: 2,
      patient: "Neha Sharma",
      doctor: "Dr. Rahul Mehta",
      date: "12 Apr 2025",
      time: "1:00 PM",
      mode: "Chat",
      status: "Upcoming",
    },
    {
      id: 3,
      patient: "Rohit Verma",
      doctor: "Dr. Kavita Nair",
      date: "08 Apr 2025",
      time: "4:00 PM",
      mode: "Voice",
      status: "Cancelled",
    },
  ];

  const handleAction = (action) => {
    alert(`${action} action executed (Demo).`);
  };

  return (
    <>
      {/* ================= HEADER ================= */}
      <section className="bg-teal-50">
        <div className="container py-16">
          <h1 className="text-3xl font-bold text-teal-800">
            Appointment Management
          </h1>
          <p className="mt-2 text-gray-600">
            Monitor and manage all consultations on the platform.
          </p>
        </div>
      </section>

      {/* ================= APPOINTMENT TABLE ================= */}
      <section className="section">
        <div className="container">
          <div className="card p-6 overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b">
                  <th className="pb-3">Patient</th>
                  <th className="pb-3">Doctor</th>
                  <th className="pb-3">Date & Time</th>
                  <th className="pb-3">Mode</th>
                  <th className="pb-3">Status</th>
                  <th className="pb-3">Actions</th>
                </tr>
              </thead>

              <tbody>
                {appointments.map((appt) => (
                  <tr key={appt.id} className="border-b last:border-none">
                    <td className="py-3">{appt.patient}</td>
                    <td className="py-3">{appt.doctor}</td>
                    <td className="py-3">
                      {appt.date} · {appt.time}
                    </td>
                    <td className="py-3">{appt.mode}</td>
                    <td
                      className={`py-3 font-medium ${
                        appt.status === "Completed"
                          ? "text-emerald-600"
                          : appt.status === "Upcoming"
                          ? "text-teal-600"
                          : "text-red-500"
                      }`}
                    >
                      {appt.status}
                    </td>
                    <td className="py-3 space-x-3">
                      {appt.status === "Upcoming" && (
                        <button
                          onClick={() => handleAction("Cancel")}
                          className="text-sm text-red-500 hover:underline"
                        >
                          Cancel
                        </button>
                      )}
                      <button
                        onClick={() => handleAction("View")}
                        className="text-sm text-teal-600 hover:underline"
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
};

export default AppointmentsAdmin;
