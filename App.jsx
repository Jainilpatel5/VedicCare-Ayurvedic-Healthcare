import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

/* Public Pages */
import Landing from "./pages/public/Landing";
import About from "./pages/public/About";
import Doctors from "./pages/public/Doctors";
import DoctorProfile from "./pages/public/DoctorProfile";
import FAQ from "./pages/public/FAQ";
import Blog from "./pages/public/Blog";
import Contact from "./pages/public/Contact";

/* Auth Pages */
import Login from "./pages/auth/Login";
import Signup from "./pages/auth/Signup";

/* Patient Pages */
import PatientDashboard from "./pages/patient/PatientDashboard";
import BookAppointment from "./pages/patient/BookAppointment";
import Appointments from "./pages/patient/Appointments";
import Chat from "./pages/patient/Chat";
import Payments from "./pages/patient/Payments";
import Settings from "./pages/patient/Settings";

/* Doctor Pages */
import DoctorDashboard from "./pages/doctor/DoctorDashboard";
import Schedule from "./pages/doctor/Schedule";
import PatientRecords from "./pages/doctor/PatientRecords";
import Prescriptions from "./pages/doctor/Prescriptions";
import Earnings from "./pages/doctor/Earnings";

/* Admin Pages */
import AdminDashboard from "./pages/admin/AdminDashboard";
import UserManagement from "./pages/admin/UserManagement";
import AppointmentsAdmin from "./pages/admin/AppointmentsAdmin";
import PaymentsAdmin from "./pages/admin/PaymentsAdmin";
import CMS from "./pages/admin/CMS";

/* Components */
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <Router>
      <Navbar />

      <Routes>
        {/* ================= PUBLIC ROUTES ================= */}
        <Route path="/" element={<Landing />} />
        <Route path="/about" element={<About />} />
        <Route path="/doctors" element={<Doctors />} />
        <Route path="/doctors/:id" element={<DoctorProfile />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/contact" element={<Contact />} />

        {/* ================= AUTH ROUTES ================= */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* ================= PATIENT ROUTES ================= */}
        <Route
          path="/patient/dashboard"
          element={
            <ProtectedRoute role="patient">
              <PatientDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/patient/book"
          element={
            <ProtectedRoute role="patient">
              <BookAppointment />
            </ProtectedRoute>
          }
        />
        <Route
          path="/patient/appointments"
          element={
            <ProtectedRoute role="patient">
              <Appointments />
            </ProtectedRoute>
          }
        />
        <Route
          path="/patient/chat"
          element={
            <ProtectedRoute role="patient">
              <Chat />
            </ProtectedRoute>
          }
        />
        <Route
          path="/patient/payments"
          element={
            <ProtectedRoute role="patient">
              <Payments />
            </ProtectedRoute>
          }
        />
        <Route
          path="/patient/settings"
          element={
            <ProtectedRoute role="patient">
              <Settings />
            </ProtectedRoute>
          }
        />

        {/* ================= DOCTOR ROUTES ================= */}
        <Route
          path="/doctor/dashboard"
          element={
            <ProtectedRoute role="doctor">
              <DoctorDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/doctor/schedule"
          element={
            <ProtectedRoute role="doctor">
              <Schedule />
            </ProtectedRoute>
          }
        />
        <Route
          path="/doctor/patients"
          element={
            <ProtectedRoute role="doctor">
              <PatientRecords />
            </ProtectedRoute>
          }
        />
        <Route
          path="/doctor/prescriptions"
          element={
            <ProtectedRoute role="doctor">
              <Prescriptions />
            </ProtectedRoute>
          }
        />
        <Route
          path="/doctor/earnings"
          element={
            <ProtectedRoute role="doctor">
              <Earnings />
            </ProtectedRoute>
          }
        />

        {/* ================= ADMIN ROUTES ================= */}
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute role="admin">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/users"
          element={
            <ProtectedRoute role="admin">
              <UserManagement />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/appointments"
          element={
            <ProtectedRoute role="admin">
              <AppointmentsAdmin />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/payments"
          element={
            <ProtectedRoute role="admin">
              <PaymentsAdmin />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/cms"
          element={
            <ProtectedRoute role="admin">
              <CMS />
            </ProtectedRoute>
          }
        />

        {/* ================= FALLBACK ================= */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>

      <Footer />
    </Router>
  );
}

export default App;
