import { useState } from "react";

const Settings = () => {
  const storedUser = JSON.parse(localStorage.getItem("vediccare_user")) || {};

  const [name, setName] = useState(storedUser.name || "");
  const [email, setEmail] = useState(storedUser.email || "");
  const [notifications, setNotifications] = useState(true);

  const handleSave = (e) => {
    e.preventDefault();

    const updatedUser = {
      ...storedUser,
      name,
      email,
    };

    localStorage.setItem("vediccare_user", JSON.stringify(updatedUser));
    alert("Settings updated successfully (Demo).");
  };

  return (
    <>
      {/* ================= HEADER ================= */}
      <section className="bg-teal-50">
        <div className="container py-16">
          <h1 className="text-3xl font-bold text-teal-800">
            Account Settings
          </h1>
          <p className="mt-2 text-gray-600">
            Manage your profile and preferences.
          </p>
        </div>
      </section>

      {/* ================= SETTINGS FORM ================= */}
      <section className="section">
        <div className="container max-w-xl">
          <form onSubmit={handleSave} className="card p-8 space-y-6">
            <div>
              <label className="label">Full Name</label>
              <input
                type="text"
                className="input"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div>
              <label className="label">Email Address</label>
              <input
                type="email"
                className="input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={notifications}
                onChange={() => setNotifications(!notifications)}
              />
              <span className="text-gray-700">
                Receive appointment notifications
              </span>
            </div>

            <button type="submit" className="btn-primary w-full">
              Save Changes
            </button>
          </form>
        </div>
      </section>
    </>
  );
};

export default Settings;
