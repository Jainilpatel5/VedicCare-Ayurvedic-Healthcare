import { useParams, Link } from "react-router-dom";
import { doctorsData } from "../../data/doctors";

const DoctorProfile = () => {
  const { id } = useParams();
  const doctor = doctorsData.find((doc) => doc.id === Number(id));

  if (!doctor) {
    return (
      <div className="container py-20 text-center">
        <h2 className="text-2xl font-bold text-red-600">
          Doctor not found
        </h2>
        <Link to="/doctors" className="btn-primary mt-6 inline-block">
          Back to Doctors
        </Link>
      </div>
    );
  }

  return (
    <>
      {/* ================= HEADER ================= */}
      <section className="bg-teal-50">
        <div className="container py-16">
          <div className="flex flex-col md:flex-row gap-8 items-center">
            <div className="w-28 h-28 bg-teal-200 rounded-full flex items-center justify-center text-4xl font-bold text-teal-700">
              {doctor.name.charAt(0)}
            </div>

            <div>
              <h1 className="text-3xl font-bold text-teal-800">
                {doctor.name}
              </h1>
              <p className="text-gray-600">
                {doctor.specialization}
              </p>
              <p className="mt-2 text-sm text-gray-600">
                ⭐ {doctor.rating} · {doctor.experience} years experience
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= DETAILS ================= */}
      <section className="section">
        <div className="container grid md:grid-cols-3 gap-10">
          {/* Left Column */}
          <div className="md:col-span-2 space-y-8">
            <div className="card p-6">
              <h2 className="font-semibold text-xl text-teal-700 mb-3">
                About Doctor
              </h2>
              <p className="text-gray-600 leading-relaxed">
                {doctor.about}
              </p>
            </div>

            <div className="card p-6">
              <h2 className="font-semibold text-xl text-teal-700 mb-3">
                Qualifications & Expertise
              </h2>
              <p className="text-gray-600">
                <strong>Qualifications:</strong> {doctor.qualifications}
              </p>
              <p className="text-gray-600 mt-2">
                <strong>Languages:</strong>{" "}
                {doctor.languages.join(", ")}
              </p>
            </div>
          </div>

          {/* Right Column */}
          <div className="card p-6 h-fit">
            <h2 className="font-semibold text-xl text-teal-700 mb-4">
              Consultation Details
            </h2>

            <p className="text-gray-600 mb-2">
              <strong>Fee:</strong> ₹{doctor.fee}
            </p>

            <p className="text-gray-600 mb-4">
              <strong>Available Slots:</strong>
            </p>

            <div className="grid grid-cols-2 gap-3 mb-6">
              {doctor.availability.map((slot, index) => (
                <div
                  key={index}
                  className="border border-teal-200 rounded-lg px-3 py-2 text-sm text-center text-teal-700"
                >
                  {slot}
                </div>
              ))}
            </div>

            <Link
              to="/login"
              className="btn-primary w-full text-center block"
            >
              Book Appointment
            </Link>

            <p className="text-xs text-gray-500 mt-3 text-center">
              Login required to book
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default DoctorProfile;
