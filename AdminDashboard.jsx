const AdminDashboard = () => {
  // Mock platform metrics
  const metrics = {
    totalUsers: 1240,
    doctors: 180,
    patients: 1060,
    appointments: 3420,
    revenue: 875000,
  };

  return (
    <>
      {/* ================= HEADER ================= */}
      <section className="bg-teal-50">
        <div className="container py-16">
          <h1 className="text-3xl font-bold text-teal-800">
            Admin Dashboard
          </h1>
          <p className="mt-2 text-gray-600">
            Platform overview and performance metrics.
          </p>
        </div>
      </section>

      {/* ================= METRICS ================= */}
      <section className="section">
        <div className="container grid md:grid-cols-5 gap-6 mb-12">
          <div className="card p-6">
            <p className="text-sm text-gray-500">Total Users</p>
            <p className="text-2xl font-bold text-teal-700">
              {metrics.totalUsers}
            </p>
          </div>

          <div className="card p-6">
            <p className="text-sm text-gray-500">Doctors</p>
            <p className="text-2xl font-bold text-emerald-600">
              {metrics.doctors}
            </p>
          </div>

          <div className="card p-6">
            <p className="text-sm text-gray-500">Patients</p>
            <p className="text-2xl font-bold text-blue-600">
              {metrics.patients}
            </p>
          </div>

          <div className="card p-6">
            <p className="text-sm text-gray-500">Appointments</p>
            <p className="text-2xl font-bold text-purple-600">
              {metrics.appointments}
            </p>
          </div>

          <div className="card p-6">
            <p className="text-sm text-gray-500">Revenue (₹)</p>
            <p className="text-2xl font-bold text-yellow-600">
              {metrics.revenue.toLocaleString()}
            </p>
          </div>
        </div>

        {/* ================= QUICK INSIGHTS ================= */}
        <div className="container">
          <div className="card p-6">
            <h2 className="text-xl font-semibold text-teal-700 mb-4">
              Platform Insights
            </h2>
            <ul className="list-disc ml-5 text-gray-600 space-y-2">
              <li>High demand for Stress & Lifestyle consultations</li>
              <li>Peak booking hours between 10 AM – 1 PM</li>
              <li>95% appointment completion rate</li>
              <li>Doctor onboarding increased by 18% this month</li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
};

export default AdminDashboard;
