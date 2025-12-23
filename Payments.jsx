const Payments = () => {
  const paymentHistory = [
    {
      id: 1,
      doctor: "Dr. Ananya Joshi",
      date: "10 Apr 2025",
      amount: 700,
      status: "Paid",
    },
    {
      id: 2,
      doctor: "Dr. Rahul Mehta",
      date: "02 Apr 2025",
      amount: 600,
      status: "Paid",
    },
  ];

  const handlePayment = (method) => {
    alert(`Payment successful via ${method} (Demo).`);
  };

  return (
    <>
      {/* ================= HEADER ================= */}
      <section className="bg-teal-50">
        <div className="container py-16">
          <h1 className="text-3xl font-bold text-teal-800">
            Payments & Billing
          </h1>
          <p className="mt-2 text-gray-600">
            Manage your consultation payments and history.
          </p>
        </div>
      </section>

      {/* ================= PAYMENT OPTIONS ================= */}
      <section className="section">
        <div className="container grid md:grid-cols-2 gap-10">
          {/* Pay Now */}
          <div className="card p-6">
            <h2 className="text-xl font-semibold text-teal-700 mb-4">
              Pay for Consultation
            </h2>

            <p className="text-gray-600 mb-6">
              Amount to pay: <strong>₹700</strong>
            </p>

            <div className="space-y-3">
              <button
                onClick={() => handlePayment("UPI")}
                className="btn-primary w-full"
              >
                Pay via UPI
              </button>
              <button
                onClick={() => handlePayment("Card")}
                className="btn-secondary w-full"
              >
                Pay via Card
              </button>
              <button
                onClick={() => handlePayment("Wallet")}
                className="btn-secondary w-full"
              >
                Pay via Wallet
              </button>
            </div>
          </div>

          {/* Payment History */}
          <div className="card p-6">
            <h2 className="text-xl font-semibold text-teal-700 mb-4">
              Payment History
            </h2>

            {paymentHistory.length > 0 ? (
              <div className="space-y-4">
                {paymentHistory.map((pay) => (
                  <div
                    key={pay.id}
                    className="flex justify-between border-b pb-2"
                  >
                    <div>
                      <p className="font-medium">{pay.doctor}</p>
                      <p className="text-sm text-gray-500">
                        {pay.date}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">₹{pay.amount}</p>
                      <p className="text-sm text-emerald-600">
                        {pay.status}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-600">
                No payment records available.
              </p>
            )}
          </div>
        </div>
      </section>
    </>
  );
};

export default Payments;
