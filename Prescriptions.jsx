import { useState } from "react";

const Prescriptions = () => {
  const [patient, setPatient] = useState("");
  const [prescription, setPrescription] = useState("");
  const [notes, setNotes] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Prescription issued successfully (Demo).");
    setPatient("");
    setPrescription("");
    setNotes("");
  };

  return (
    <>
      {/* ================= HEADER ================= */}
      <section className="bg-teal-50">
        <div className="container py-16">
          <h1 className="text-3xl font-bold text-teal-800">
            Prescriptions & Reports
          </h1>
          <p className="mt-2 text-gray-600">
            Create and share prescriptions with patients.
          </p>
        </div>
      </section>

      {/* ================= PRESCRIPTION FORM ================= */}
      <section className="section">
        <div className="container max-w-2xl">
          <form onSubmit={handleSubmit} className="card p-8 space-y-6">
            <div>
              <label className="label">Patient Name</label>
              <input
                type="text"
                className="input"
                value={patient}
                onChange={(e) => setPatient(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="label">Prescription Details</label>
              <textarea
                rows="5"
                className="input resize-none"
                placeholder="Medicines, dosage, duration..."
                value={prescription}
                onChange={(e) => setPrescription(e.target.value)}
                required
              ></textarea>
            </div>

            <div>
              <label className="label">Additional Notes</label>
              <textarea
                rows="3"
                className="input resize-none"
                placeholder="Lifestyle advice, follow-ups..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              ></textarea>
            </div>

            <div>
              <label className="label">Upload Report (Optional)</label>
              <input type="file" className="input" />
            </div>

            <button type="submit" className="btn-primary w-full">
              Issue Prescription
            </button>
          </form>
        </div>
      </section>
    </>
  );
};

export default Prescriptions;
