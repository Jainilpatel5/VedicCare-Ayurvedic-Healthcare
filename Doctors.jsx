import { useState } from "react";
import { Link } from "react-router-dom";
import { doctorsData } from "../../data/doctors";

const Doctors = () => {
  const [search, setSearch] = useState("");
  const [specialty, setSpecialty] = useState("all");

  const filteredDoctors = doctorsData.filter((doctor) => {
    const matchesSearch =
      doctor.name.toLowerCase().includes(search.toLowerCase()) ||
      doctor.specialization.toLowerCase().includes(search.toLowerCase());

    const matchesSpecialty =
      specialty === "all" || doctor.specialization === specialty;

    return matchesSearch && matchesSpecialty;
  });

  return (
    <>
      {/* ================= HEADER ================= */}
      <section className="bg-teal-50">
        <div className="container py-16 text-center">
          <h1 className="text-4xl font-bold text-teal-800">
            Find Ayurvedic Doctors
          </h1>
          <p className="mt-4 text-gray-600">
            Browse and consult certified Ayurvedic practitioners.
          </p>
        </div>
      </section>

      {/* ================= SEARCH & FILTER ================= */}
      <section className="section">
        <div className="container">
          <div className="flex flex-col md:flex-row gap-4 mb-10">
            <input
              type="text"
              placeholder="Search by doctor name or specialty"
              className="input"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <select
              className="input"
              value={specialty}
              onChange={(e) => setSpecialty(e.target.value)}
            >
              <option value="all">All Specialties</option>
              <option value="General Ayurveda">General Ayurveda</option>
              <option value="Skin & Hair">Skin & Hair</option>
              <option value="Digestive Health">Digestive Health</option>
              <option value="Stress & Lifestyle">Stress & Lifestyle</option>
              <option value="Joint & Pain">Joint & Pain</option>
            </select>
          </div>

          {/* ================= DOCTORS GRID ================= */}
          <div className="grid md:grid-cols-3 gap-8">
            {filteredDoctors.length > 0 ? (
              filteredDoctors.map((doctor) => (
                <div key={doctor.id} className="card p-6">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-teal-100 rounded-full flex items-center justify-center text-teal-700 font-bold">
                      {doctor.name.charAt(0)}
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg">
                        {doctor.name}
                      </h3>
                      <p className="text-sm text-gray-600">
                        {doctor.specialization}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 text-sm text-gray-600 space-y-1">
                    <p>Experience: {doctor.experience} years</p>
                    <p>Fee: ₹{doctor.fee}</p>
                    <p>Rating: ⭐ {doctor.rating}</p>
                  </div>

                  <Link
                    to={`/doctors/${doctor.id}`}
                    className="btn-primary w-full block text-center mt-6"
                  >
                    View Profile
                  </Link>
                </div>
              ))
            ) : (
              <p className="text-gray-600">
                No doctors found for the selected criteria.
              </p>
            )}
          </div>
        </div>
      </section>
    </>
  );
};

export default Doctors;
