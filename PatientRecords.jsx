import { useState } from "react";

const PatientRecords = () => {
  const [selectedPatient, setSelectedPatient] = useState(null);

  // Mock patient records
  const patients = [
    {
      id: 1,
      name: "Amit Patel",
      age: 34,
      issue: "Digestive Issues",
      notes: "Recommended dietary changes and herbal medication.",
    },
    {
      id: 2,
      name: "Neha Sharma",
      age: 29,
      issue: "Stress & Anxiety",
      notes: "Advised meditation, Panchakarma therapy, and lifestyle changes.",
    },
    {
      id: 3,
      name: "Rohit Verma",
      age: 42,
      issue: "Joint Pain",
      notes: "Prescribed Ayurvedic oils and pain management therapy.",
    },
  ];

  return (
    <>
      {/* ================= HEADER ================= */}
      <section className="bg-teal-50">
        <div className="container py-16">
          <h1 className="text-3xl font-bold text-teal-800">
            Patient Medical Records
          </h1>
          <p className="mt-2 text-gray-600">
            View patient history and consultation notes.
          </p>
        </div>
      </section>

      {/* ================= RECORDS ================= */}
      <section className="section">
        <div className="container grid md:grid-cols-3 gap-8">
          {/* Patient List */}
          <div className="card p-6">
            <h2 className="font-semibold text-teal-700 mb-4">
              Patients
            </h2>

            <ul className="space-y-3">
              {patients.map((patient) => (
                <li
                  key={patient.id}
                  onClick={() => setSelectedPatient(patient)}
                  className={`cursor-pointer p-3 rounded-lg ${
                    selectedPatient?.id === patient.id
                      ? "bg-teal-50 text-teal-700"
                      : "hover:bg-gray-50"
                  }`}
                >
                  <p className="font-medium">{patient.name}</p>
                  <p className="text-sm text-gray-600">
                    {patient.issue}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* Patient Details */}
          <div className="md:col-span-2 card p-6">
            {selectedPatient ? (
              <>
                <h2 className="text-xl font-semibold text-teal-700 mb-2">
                  {selectedPatient.name}
                </h2>
                <p className="text-gray-600 mb-2">
                  <strong>Age:</strong> {selectedPatient.age}
                </p>
                <p className="text-gray-600 mb-4">
                  <strong>Health Issue:</strong>{" "}
                  {selectedPatient.issue}
                </p>

                <h3 className="font-semibold text-teal-700 mb-2">
                  Consultation Notes
                </h3>
                <p className="text-gray-600">
                  {selectedPatient.notes}
                </p>
              </>
            ) : (
              <p className="text-gray-600">
                Select a patient to view medical records.
              </p>
            )}
          </div>
        </div>
      </section>
    </>
  );
};

export default PatientRecords;
