const PaymentsAdmin = () => {
  const payments = [
    {
      id: 1,
      doctor: "Dr. Ananya Joshi",
      patient: "Amit Patel",
      amount: 700,
      date: "10 Apr 2025",
      status: "Paid",
    },
    {
      id: 2,
      doctor: "Dr. Rahul Mehta",
      patient: "Neha Sharma",
      amount: 600,
      date: "12 Apr 2025",
      status: "Paid",
    },
    {
      id: 3,
      doctor: "Dr. Kavita Nair",
      patient: "Rohit Verma",
      amount: 900,
      date: "08 Apr 2025",
      status: "Pending",
    },
  ];

  const handlePayout = () => {
    alert("Payout processed successfully (Demo).");
  };

  return (
    <>
      {/* ================= HEADER ================= */}
      <section className="bg-teal-50">
        <div className="container py-16">
          <h1 className="text-3xl font-bold text-teal-800">
            Payments & Payouts
          </h1>
          <p className="mt-2 text-gray-600">
            Manage platform revenue and doctor payouts.
          </p>
        </div>
      </section>

      {/* ================= PAYMENTS TABLE ================= */}
      <section className="section">
        <div className="container">
          <div className="card p-6 overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b">
                  <th className="pb-3">Doctor</th>
                  <th className="pb-3">Patient</th>
                  <th className="pb-3">Amount</th>
                  <th className="pb-3">Date</th>
                  <th className="pb-3">Status</th>
                  <th className="pb-3">Action</th>
                </tr>
              </thead>

              <tbody>
                {payments.map((pay) => (
                  <tr key={pay.id} className="border-b last:border-none">
                    <td className="py-3">{pay.doctor}</td>
                    <td className="py-3">{pay.patient}</td>
                    <td className="py-3">₹{pay.amount}</td>
                    <td className="py-3">{pay.date}</td>
                    <td
                      className={`py-3 font-medium ${
                        pay.status === "Paid"
                          ? "text-emerald-600"
                          : "text-yellow-600"
                      }`}
                    >
                      {pay.status}
                    </td>
                    <td className="py-3">
                      {pay.status === "Pending" ? (
                        <button
                          onClick={handlePayout}
                          className="text-sm text-teal-600 hover:underline"
                        >
                          Process Payout
                        </button>
                      ) : (
                        <span className="text-sm text-gray-500">
                          Completed
                        </span>
                      )}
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

export default PaymentsAdmin;
