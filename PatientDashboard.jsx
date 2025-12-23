import { Link } from "react-router-dom";

const PatientDashboard = () => {
  const user = JSON.parse(localStorage.getItem("vediccare_user"));

  // Mock upcoming appointments
  const upcomingAppointments = [
    {
      id: 1,
      doctor: "Dr. Ananya Joshi",
      date: "10 Apr 2025",
      time: "10:00 AM",
      mode: "Video",
    },
    {
      id: 2,
      doctor: "Dr. Rahul Mehta",
      date: "15 Apr 2025",
      time: "3:00 PM",
      mode: "Chat",
    },
  ];

  return (
    <section className="section">
      <div className="container">
        <h1 className="text-3xl font-bold text-teal-800 mb-2">
          Welcome, {user?.name || "Patient"}
        </h1>
        <p className="text-gray-600 mb-10">
          Manage your consultations and health records from here.
        </p>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <Link to="/doctors" className="card p-6 hover:shadow-md transition">
            <h3 className="font-semibold text-teal-700 mb-2">
              Find a Doctor
            </h3>
            <p className="text-gray-600 text-sm">
              Browse specialists and book appointments.
            </p>
          </Link>

          <Link
            to="/patient/appointments"
            className="card p-6 hover:shadow-md transition"
          >
            <h3 className="font-semibold text-teal-700 mb-2">
              My Appointments
            </h3>
            <p className="text-gray-600 text-sm">
              View upcoming and past consultations.
            </p>
          </Link>

          <Link
            to="/patient/chat"
            className="card p-6 hover:shadow-md transition"
          >
            <h3 className="font-semibold text-teal-700 mb-2">
              Chat with Doctor
            </h3>
            <p className="text-gray-600 text-sm">
              Continue consultation conversations.
            </p>
          </Link>
        </div>

        {/* Upcoming Appointments */}
        <div>
          <h2 className="text-xl font-semibold text-teal-700 mb-4">
            Upcoming Appointments
          </h2>

          {upcomingAppointments.length > 0 ? (
            <div className="space-y-4">
              {upcomingAppointments.map((appt) => (
                <div key={appt.id} className="card p-4 flex justify-between">
                  <div>
                    <p className="font-medium">{appt.doctor}</p>
                    <p className="text-sm text-gray-600">
                      {appt.date} · {appt.time}
                    </p>
                  </div>
                  <span className="text-sm text-emerald-600">
                    {appt.mode}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-600">
              You have no upcoming appointments.
            </p>
          )}
        </div>
      </div>
    </section>
  );
};

export default PatientDashboard;
