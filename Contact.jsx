const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you for contacting VedicCare. We will reach out soon!");
  };

  return (
    <>
      {/* ================= HEADER ================= */}
      <section className="bg-teal-50">
        <div className="container py-16 text-center">
          <h1 className="text-4xl font-bold text-teal-800">
            Contact & Support
          </h1>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Have questions, feedback, or need help? We’re here for you.
          </p>
        </div>
      </section>

      {/* ================= CONTACT FORM ================= */}
      <section className="section">
        <div className="container grid md:grid-cols-2 gap-12 items-start">
          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="card p-8 space-y-5"
          >
            <div>
              <label className="label">Full Name</label>
              <input type="text" required className="input" />
            </div>

            <div>
              <label className="label">Email Address</label>
              <input type="email" required className="input" />
            </div>

            <div>
              <label className="label">Message</label>
              <textarea
                rows="5"
                required
                className="input resize-none"
              ></textarea>
            </div>

            <button type="submit" className="btn-primary w-full">
              Send Message
            </button>
          </form>

          {/* Contact Info */}
          <div>
            <h2 className="text-2xl font-bold text-teal-700 mb-4">
              Get in Touch
            </h2>

            <p className="text-gray-600 mb-6">
              Our support team is available to assist you with appointments,
              technical issues, or general inquiries.
            </p>

            <ul className="space-y-4 text-gray-700">
              <li>
                📧 <strong>Email:</strong> support@vediccare.in
              </li>
              <li>
                📞 <strong>Phone:</strong> +91 9XXXX XXXXX
              </li>
              <li>
                ⏰ <strong>Support Hours:</strong> Mon – Sat (9AM – 7PM)
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
