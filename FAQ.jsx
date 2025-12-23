import { useState } from "react";

const faqData = [
  {
    question: "How do I book a consultation on VedicCare?",
    answer:
      "You can browse doctors, view their profiles, and book an appointment by selecting an available time slot after logging in.",
  },
  {
    question: "How does online Ayurvedic consultation work?",
    answer:
      "Consultations are conducted through secure video, voice, or chat. Doctors review your health concerns and provide personalized guidance.",
  },
  {
    question: "Are the doctors on VedicCare verified?",
    answer:
      "Yes, all doctors undergo license and credential verification before joining the platform.",
  },
  {
    question: "Is my medical information secure?",
    answer:
      "Yes, VedicCare follows strict privacy and security practices to protect your data.",
  },
  {
    question: "Will I receive prescriptions online?",
    answer:
      "After consultation, doctors can issue e-prescriptions and follow-up care plans digitally.",
  },
  {
    question: "Can I reschedule or cancel appointments?",
    answer:
      "Yes, appointments can be rescheduled or canceled according to the doctor’s policy.",
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <>
      {/* ================= HEADER ================= */}
      <section className="bg-teal-50">
        <div className="container py-16 text-center">
          <h1 className="text-4xl font-bold text-teal-800">
            Help & Frequently Asked Questions
          </h1>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Everything you need to know about consulting doctors on VedicCare.
          </p>
        </div>
      </section>

      {/* ================= FAQ SECTION ================= */}
      <section className="section">
        <div className="container max-w-3xl">
          {faqData.map((item, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-xl mb-4 overflow-hidden"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex justify-between items-center px-6 py-4 text-left text-teal-700 font-medium bg-white"
              >
                {item.question}
                <span>{openIndex === index ? "−" : "+"}</span>
              </button>

              {openIndex === index && (
                <div className="px-6 py-4 bg-gray-50 text-gray-600">
                  {item.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default FAQ;
