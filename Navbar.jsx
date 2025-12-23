import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";


const Navbar = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("vediccare_user"));
    setUser(storedUser);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("vediccare_user");
    setUser(null);
    navigate("/");
  };

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="container flex items-center justify-between h-16">
        {/* Logo */}
        <Link to="/" className="text-xl font-bold text-teal-700">
          VedicCare
        </Link>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-6">
          {!user && (
            <>
              <Link to="/doctors" className="text-gray-600 hover:text-teal-600 flex gap-1 justify-center items-center">
                Find Doctors
              </Link>
              <Link to="/about" className="text-gray-600 hover:text-teal-600 flex gap-1 justify-center items-center">
                About
              </Link>
              <Link to="/faq" className="text-gray-600 hover:text-teal-600">
                FAQ
              </Link>
              <Link to="/blog" className="text-gray-600 hover:text-teal-600">
                Blog
              </Link>
              <Link to="/contact" className="text-gray-600 hover:text-teal-600">
                Contact
              </Link>
            </>
          )}

          {/* Patient Navigation */}
          {user?.role === "patient" && (
            <>
              <Link to="/patient/dashboard" className="nav-link">
                Dashboard
              </Link>
              <Link to="/patient/book" className="nav-link">
                Book Appointment
              </Link>
              <Link to="/patient/appointments" className="nav-link">
                Appointments
              </Link>
              <Link to="/patient/chat" className="nav-link">
                Chat
              </Link>
            </>
          )}

          {/* Doctor Navigation */}
          {user?.role === "doctor" && (
            <>
              <Link to="/doctor/dashboard" className="nav-link">
                Dashboard
              </Link>
              <Link to="/doctor/schedule" className="nav-link">
                Schedule
              </Link>
              <Link to="/doctor/patients" className="nav-link">
                Patients
              </Link>
              <Link to="/doctor/earnings" className="nav-link">
                Earnings
              </Link>
            </>
          )}

          {/* Admin Navigation */}
          {user?.role === "admin" && (
            <>
              <Link to="/admin/dashboard" className="nav-link">
                Admin
              </Link>
              <Link to="/admin/users" className="nav-link">
                Users
              </Link>
              <Link to="/admin/appointments" className="nav-link">
                Appointments
              </Link>
              <Link to="/admin/cms" className="nav-link">
                CMS
              </Link>
            </>
          )}
        </div>

        {/* Right Side Actions */}
        <div className="flex items-center gap-4">
          {!user ? (
            <>
              <Link to="/login" className="text-teal-600 font-medium">
                Login
              </Link>
              <Link to="/signup" className="btn-primary">
                Sign Up
              </Link>
            </>
          ) : (
            <>
              <span className="text-sm text-gray-600 hidden sm:block">
                {user.email}
              </span>
              <button
                onClick={handleLogout}
                className="text-red-500 hover:text-red-600 font-medium"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
