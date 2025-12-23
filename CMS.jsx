import { useState } from "react";

const CMS = () => {
  const [blogs, setBlogs] = useState([
    { id: 1, title: "Ayurveda Basics", status: "Published" },
    { id: 2, title: "Healthy Digestion Tips", status: "Draft" },
  ]);

  const [faqs, setFaqs] = useState([
    { id: 1, question: "How do I book an appointment?" },
    { id: 2, question: "Is my data secure?" },
  ]);

  const addBlog = () => {
    const title = prompt("Enter blog title");
    if (title) {
      setBlogs([...blogs, { id: Date.now(), title, status: "Draft" }]);
    }
  };

  const addFaq = () => {
    const question = prompt("Enter FAQ question");
    if (question) {
      setFaqs([...faqs, { id: Date.now(), question }]);
    }
  };

  return (
    <>
      {/* ================= HEADER ================= */}
      <section className="bg-teal-50">
        <div className="container py-16">
          <h1 className="text-3xl font-bold text-teal-800">
            Content Management
          </h1>
          <p className="mt-2 text-gray-600">
            Manage blogs, FAQs, and static content.
          </p>
        </div>
      </section>

      {/* ================= CMS CONTENT ================= */}
      <section className="section">
        <div className="container grid md:grid-cols-2 gap-10">
          {/* Blogs */}
          <div className="card p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-teal-700">
                Blog Posts
              </h2>
              <button
                onClick={addBlog}
                className="btn-secondary text-sm"
              >
                + Add Blog
              </button>
            </div>

            <ul className="space-y-3">
              {blogs.map((blog) => (
                <li
                  key={blog.id}
                  className="flex justify-between border-b pb-2"
                >
                  <span>{blog.title}</span>
                  <span className="text-sm text-gray-500">
                    {blog.status}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* FAQs */}
          <div className="card p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-teal-700">
                FAQs
              </h2>
              <button
                onClick={addFaq}
                className="btn-secondary text-sm"
              >
                + Add FAQ
              </button>
            </div>

            <ul className="space-y-3">
              {faqs.map((faq) => (
                <li key={faq.id} className="border-b pb-2">
                  {faq.question}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
};

export default CMS;
