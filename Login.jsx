import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("patient");

  const handleSubmit = (e) => {
    e.preventDefault();

    // Mock authentication
    const user = {
      email,
      role,
    };

    localStorage.setItem("vediccare_user", JSON.stringify(user));

    // Redirect based on role
    if (role === "patient") {
      navigate("/patient/dashboard");
    } else if (role === "doctor") {
      navigate("/doctor/dashboard");
    } else if (role === "admin") {
      navigate("/admin/dashboard");
    }
  };

  return (
    <section className="min-h-[80vh] flex items-center justify-center bg-gray-50">
      <div className="card p-8 w-full max-w-md">
        <h1 className="text-2xl font-bold text-teal-700 mb-2">
          Login to VedicCare
        </h1>
        <p className="text-gray-600 mb-6">
          Access your dashboard securely
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="label">Email</label>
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
            <label className="label">Login As</label>
            <select
              className="input"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option value="patient">Patient</option>
              <option value="doctor">Doctor</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          <button type="submit" className="btn-primary w-full">
            Login
          </button>
        </form>

        <p className="mt-6 text-sm text-gray-600 text-center">
          Don’t have an account?{" "}
          <Link to="/signup" className="text-teal-600 font-medium">
            Sign up
          </Link>
        </p>
      </div>
    </section>
  );
};

export default Login;
