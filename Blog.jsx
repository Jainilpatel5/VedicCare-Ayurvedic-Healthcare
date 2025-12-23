const blogPosts = [
  {
    id: 1,
    title: "Understanding Ayurveda: A Holistic Approach to Health",
    summary:
      "Ayurveda focuses on balancing mind, body, and spirit through natural remedies and lifestyle changes.",
    date: "March 12, 2025",
  },
  {
    id: 2,
    title: "Daily Ayurvedic Practices for Better Digestion",
    summary:
      "Simple Ayurvedic habits that can improve digestion and overall gut health.",
    date: "March 20, 2025",
  },
  {
    id: 3,
    title: "Managing Stress Naturally with Ayurveda",
    summary:
      "Learn how Ayurvedic therapies and routines help reduce stress and anxiety.",
    date: "April 2, 2025",
  },
];

const Blog = () => {
  return (
    <>
      {/* ================= HEADER ================= */}
      <section className="bg-teal-50">
        <div className="container py-16 text-center">
          <h1 className="text-4xl font-bold text-teal-800">
            Health & Wellness Blog
          </h1>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Explore Ayurvedic insights, preventive care tips, and holistic
            wellness guides curated by experts.
          </p>
        </div>
      </section>

      {/* ================= BLOG LIST ================= */}
      <section className="section">
        <div className="container grid md:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <div key={post.id} className="card p-6">
              <p className="text-sm text-gray-500 mb-2">{post.date}</p>
              <h3 className="text-lg font-semibold text-teal-700 mb-2">
                {post.title}
              </h3>
              <p className="text-gray-600 mb-4">{post.summary}</p>

              <button className="text-teal-600 font-medium hover:underline">
                Read More →
              </button>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default Blog;
