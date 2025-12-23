const About = () => {
  return (
    <>
      {/* ================= PAGE HEADER ================= */}
      <section className="bg-teal-50">
        <div className="container py-20 text-center">
          <h1 className="text-4xl font-bold text-teal-800">
            About VedicCare
          </h1>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Bridging ancient Ayurvedic wisdom with modern digital healthcare.
          </p>
        </div>
      </section>

      {/* ================= MISSION & VISION ================= */}
      <section className="section">
        <div className="container grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="section-title">Our Mission</h2>
            <p className="text-gray-600 leading-relaxed">
              At VedicCare, our mission is to make authentic Ayurvedic
              healthcare accessible to everyone by leveraging technology.
              We aim to empower individuals with holistic, preventive, and
              personalized healthcare solutions.
            </p>
          </div>

          <div>
            <h2 className="section-title">Our Vision</h2>
            <p className="text-gray-600 leading-relaxed">
              We envision a world where Ayurveda complements modern medicine,
              offering sustainable wellness and long-term health through
              trusted digital consultation platforms.
            </p>
          </div>
        </div>
      </section>

      {/* ================= VALUES ================= */}
      <section className="bg-gray-50 section">
        <div className="container text-center">
          <h2 className="section-title">Our Core Values</h2>

          <div className="mt-12 grid md:grid-cols-4 gap-8">
            <div className="card p-6">
              <h3 className="font-semibold text-teal-700 mb-2">
                Authenticity
              </h3>
              <p className="text-gray-600">
                We follow genuine Ayurvedic principles rooted in ancient
                knowledge.
              </p>
            </div>

            <div className="card p-6">
              <h3 className="font-semibold text-teal-700 mb-2">
                Trust & Ethics
              </h3>
              <p className="text-gray-600">
                Patient safety, privacy, and ethical practice are our top
                priorities.
              </p>
            </div>

            <div className="card p-6">
              <h3 className="font-semibold text-teal-700 mb-2">
                Accessibility
              </h3>
              <p className="text-gray-600">
                Making quality Ayurvedic healthcare reachable across regions.
              </p>
            </div>

            <div className="card p-6">
              <h3 className="font-semibold text-teal-700 mb-2">
                Patient-Centric Care
              </h3>
              <p className="text-gray-600">
                Every treatment plan is designed around individual needs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= TEAM / TRUST ================= */}
      <section className="section">
        <div className="container text-center">
          <h2 className="section-title">Our Commitment</h2>
          <p className="section-subtitle mx-auto">
            VedicCare collaborates with licensed Ayurvedic doctors who are
            dedicated to providing responsible and evidence-based care.
          </p>

          <div className="mt-10 max-w-3xl mx-auto text-gray-600 leading-relaxed">
            <p>
              All practitioners on VedicCare go through a strict verification
              process, ensuring their qualifications, experience, and
              professional credentials meet required standards.
            </p>
            <p className="mt-4">
              Our platform is built with privacy-first technology, ensuring
              consultations and medical records remain confidential and secure.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
