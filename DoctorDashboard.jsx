import { Link } from "react-router-dom";

const DoctorDashboard = () => {
  const user = JSON.parse(localStorage.getItem("vediccare_user"));

  // Mock data
  const todayAppointments = [
    {
      id: 1,
      patient: "Amit Patel",
      time: "10:00 AM",
      mode: "Video",
    },
    {
      id: 2,
      patient: "Neha Sharma",
      time: "1:00 PM",
      mode: "Chat",
    },
  ];

  const earnings = {
    today: 1400,
    thisMonth: 18500,
  };

  return (
    <section className="section">
      <div className="container">
        <h1 className="text-3xl font-bold text-teal-800 mb-2">
          Welcome, Dr. {user?.name || "Doctor"}
        </h1>
        <p className="text-gray-600 mb-10">
          Manage your consultations, patients, and earnings.
        </p>

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="card p-6">
            <h3 className="text-sm text-gray-500">Today’s Earnings</h3>
            <p className="text-2xl font-bold text-emerald-600">
              ₹{earnings.today}
            </p>
          </div>

          <div className="card p-6">
            <h3 className="text-sm text-gray-500">This Month</h3>
            <p className="text-2xl font-bold text-teal-700">
              ₹{earnings.thisMonth}
            </p>
          </div>

          <Link
            to="/doctor/schedule"
            className="card p-6 hover:shadow-md transition"
          >
            <h3 className="font-semibold text-teal-700 mb-2">
              Manage Schedule
            </h3>
            <p className="text-gray-600 text-sm">
              Update availability & slots
            </p>
          </Link>
        </div>

        {/* Appointments */}
        <div>
          <h2 className="text-xl font-semibold text-teal-700 mb-4">
            Today’s Appointments
          </h2>

          {todayAppointments.length > 0 ? (
            <div className="space-y-4">
              {todayAppointments.map((appt) => (
                <div
                  key={appt.id}
                  className="card p-4 flex justify-between items-center"
                >
                  <div>
                    <p className="font-medium">{appt.patient}</p>
                    <p className="text-sm text-gray-600">
                      {appt.time} · {appt.mode}
                    </p>
                  </div>
                  <button className="btn-primary text-sm">
                    Start Consultation
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-600">
              No appointments scheduled for today.
            </p>
          )}
        </div>
      </div>
    </section>
  );
};

export default DoctorDashboard;
