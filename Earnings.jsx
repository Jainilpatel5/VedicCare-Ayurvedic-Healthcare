const Earnings = () => {
  const earningsSummary = {
    total: 42500,
    thisMonth: 18500,
    pending: 3200,
  };

  const transactions = [
    {
      id: 1,
      patient: "Amit Patel",
      date: "10 Apr 2025",
      amount: 700,
      status: "Paid",
    },
    {
      id: 2,
      patient: "Neha Sharma",
      date: "02 Apr 2025",
      amount: 600,
      status: "Paid",
    },
    {
      id: 3,
      patient: "Rohit Verma",
      date: "28 Mar 2025",
      amount: 900,
      status: "Pending",
    },
  ];

  return (
    <>
      {/* ================= HEADER ================= */}
      <section className="bg-teal-50">
        <div className="container py-16">
          <h1 className="text-3xl font-bold text-teal-800">
            Earnings & Payouts
          </h1>
          <p className="mt-2 text-gray-600">
            Track your consultation earnings and payouts.
          </p>
        </div>
      </section>

      {/* ================= SUMMARY ================= */}
      <section className="section">
        <div className="container grid md:grid-cols-3 gap-6 mb-12">
          <div className="card p-6">
            <p className="text-sm text-gray-500">Total Earnings</p>
            <p className="text-2xl font-bold text-teal-700">
              ₹{earningsSummary.total}
            </p>
          </div>

          <div className="card p-6">
            <p className="text-sm text-gray-500">This Month</p>
            <p className="text-2xl font-bold text-emerald-600">
              ₹{earningsSummary.thisMonth}
            </p>
          </div>

          <div className="card p-6">
            <p className="text-sm text-gray-500">Pending Payout</p>
            <p className="text-2xl font-bold text-yellow-600">
              ₹{earningsSummary.pending}
            </p>
          </div>
        </div>

        {/* ================= TRANSACTIONS ================= */}
        <div className="container">
          <h2 className="text-xl font-semibold text-teal-700 mb-4">
            Consultation Transactions
          </h2>

          <div className="card p-6 space-y-4">
            {transactions.map((txn) => (
              <div
                key={txn.id}
                className="flex justify-between border-b pb-2 last:border-none"
              >
                <div>
                  <p className="font-medium">{txn.patient}</p>
                  <p className="text-sm text-gray-500">{txn.date}</p>
                </div>

                <div className="text-right">
                  <p className="font-medium">₹{txn.amount}</p>
                  <p
                    className={`text-sm ${
                      txn.status === "Paid"
                        ? "text-emerald-600"
                        : "text-yellow-600"
                    }`}
                  >
                    {txn.status}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Earnings;
