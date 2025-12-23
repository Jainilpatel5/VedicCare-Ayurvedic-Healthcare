import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

const Signup = () => {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("patient");

  const handleSubmit = (e) => {
    e.preventDefault();

    // Mock user creation
    const user = {
      name,
      email,
      role,
    };

    localStorage.setItem("vediccare_user", JSON.stringify(user));

    // Redirect based on role
    if (role === "patient") {
      navigate("/patient/dashboard");
    } else if (role === "doctor") {
      navigate("/doctor/dashboard");
    }
  };

  return (
    <section className="min-h-[80vh] flex items-center justify-center bg-gray-50">
      <div className="card p-8 w-full max-w-md">
        <h1 className="text-2xl font-bold text-teal-700 mb-2">
          Create Your VedicCare Account
        </h1>
        <p className="text-gray-600 mb-6">
          Join VedicCare to access holistic Ayurvedic healthcare.
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="label">Full Name</label>
            <input
              type="text"
              required
              className="input"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div>
            <label className="label">Email Address</label>
            <input
              type="email"
              required
              className="input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <label className="label">Password</label>
            <input
              type="password"
              required
              className="input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div>
            <label className="label">Register As</label>
            <select
              className="input"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option value="patient">Patient</option>
              <option value="doctor">Doctor</option>
            </select>
          </div>

          {/* Doctor Notice */}
          {role === "doctor" && (
            <div className="bg-yellow-50 border border-yellow-200 text-yellow-700 text-sm p-3 rounded-lg">
              Doctor accounts require credential verification before going live.
            </div>
          )}

          <button type="submit" className="btn-primary w-full">
            Sign Up
          </button>
        </form>

        <p className="mt-6 text-sm text-gray-600 text-center">
          Already have an account?{" "}
          <Link to="/login" className="text-teal-600 font-medium">
            Login
          </Link>
        </p>
      </div>
    </section>
  );
};

export default Signup;
