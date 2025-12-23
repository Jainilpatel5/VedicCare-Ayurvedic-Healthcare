import { Link } from "react-router-dom";

const Landing = () => {
  return (
    <>
      {/* ================= HERO SECTION ================= */}
      <section className="bg-gradient-to-br from-teal-50 to-emerald-50">
        <div className="container py-24 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-teal-800 leading-tight text-center sm:text-left">
              Ayurvedic Care, <br />
              Anytime. Anywhere.
            </h1>

            <p className="mt-6 text-lg text-gray-600 text-center sm:text-left">
              VedicCare connects patients with certified Ayurvedic doctors
              through secure video, voice, and chat consultations — bringing
              holistic healing to your fingertips.
            </p>

            <div className="mt-8 flex gap-4 justify-center items-center sm:justify-normal">
              <Link to="/doctors" className="btn-primary">
                Find a Doctor
              </Link>
              <Link to="/signup" className="btn-secondary">
                Get Started
              </Link>
            </div>

            <div className="mt-8 flex gap-6 text-sm text-gray-600 text-center sm:text-left">
              <span>✔ Licensed Doctors</span>
              <span>✔ Secure Consultations</span>
              <span>✔ Trusted by Patients</span>
            </div>
          </div>

          {/* Hero Visual (Placeholder) */}
          <div className="block">
            <div className="bg-white rounded-3xl shadow-md p-8">
              <p className="text-teal-700 font-semibold mb-4">
                Popular Specialties
              </p>
              <ul className="space-y-3 text-gray-700">
                <li>🌿 General Ayurveda</li>
                <li>🧠 Stress & Lifestyle Disorders</li>
                <li>🦴 Joint & Pain Management</li>
                <li>🌸 Skin & Hair Care</li>
                <li>🍃 Digestive Health</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SERVICES SECTION ================= */}
      <section className="section">
        <div className="container text-center">
          <h2 className="section-title">What We Offer</h2>
          <p className="section-subtitle mx-auto">
            Comprehensive Ayurvedic healthcare services designed for modern
            living.
          </p>

          <div className="mt-12 grid md:grid-cols-3 gap-8">
            <div className="card p-6">
              <h3 className="text-lg font-semibold text-teal-700 mb-2">
                Video Consultation
              </h3>
              <p className="text-gray-600">
                Face-to-face consultation with experienced Ayurvedic doctors
                from the comfort of your home.
              </p>
            </div>

            <div className="card p-6">
              <h3 className="text-lg font-semibold text-teal-700 mb-2">
                Voice & Chat Support
              </h3>
              <p className="text-gray-600">
                Ask questions, share reports, and get guidance through secure
                chat or voice calls.
              </p>
            </div>

            <div className="card p-6">
              <h3 className="text-lg font-semibold text-teal-700 mb-2">
                E-Prescriptions
              </h3>
              <p className="text-gray-600">
                Receive personalized Ayurvedic prescriptions and follow-up
                plans after your consultation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= HOW IT WORKS ================= */}
      <section className="bg-gray-50 section">
        <div className="container text-center">
          <h2 className="section-title">How It Works</h2>
          <p className="section-subtitle mx-auto">
            Simple steps to start your Ayurvedic healing journey.
          </p>

          <div className="mt-12 grid md:grid-cols-4 gap-6">
            {[
              "Search & Choose Doctor",
              "Book Appointment",
              "Consult via Video / Chat",
              "Receive Prescription",
            ].map((step, index) => (
              <div key={index} className="card p-6">
                <div className="text-2xl font-bold text-emerald-600 mb-2">
                  {index + 1}
                </div>
                <p className="text-gray-700 font-medium">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= TRUST SECTION ================= */}
      <section className="section">
        <div className="container text-center">
          <h2 className="section-title">Why Choose VedicCare?</h2>

          <div className="mt-12 grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="font-semibold text-teal-700 mb-2">
                Verified Doctors
              </h3>
              <p className="text-gray-600">
                All doctors are verified and licensed practitioners of
                Ayurveda.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-teal-700 mb-2">
                Secure & Private
              </h3>
              <p className="text-gray-600">
                Your medical data and consultations are kept confidential and
                secure.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-teal-700 mb-2">
                Patient-First Care
              </h3>
              <p className="text-gray-600">
                Personalized care plans focused on long-term wellness.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="bg-teal-700 text-white">
        <div className="container py-16 text-center">
          <h2 className="text-3xl md:text-4xl font-bold">
            Start Your Healing Journey Today
          </h2>
          <p className="mt-4 text-teal-100">
            Connect with trusted Ayurvedic doctors and take control of your
            health.
          </p>

          <Link
            to="/signup"
            className="inline-block mt-8 bg-white text-teal-700 px-8 py-3 rounded-xl font-semibold hover:bg-teal-50 transition"
          >
            Sign Up Now
          </Link>
        </div>
      </section>
    </>
  );
};

export default Landing;
