import { Navigate } from "react-router-dom";

/*
  Mock authentication using localStorage.
  Stored user example:
  {
    "email": "user@test.com",
    "role": "patient" | "doctor" | "admin"
  }
*/

const ProtectedRoute = ({ children, role }) => {
  const user = JSON.parse(localStorage.getItem("vediccare_user"));

  // If user is not logged in
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // If role does not match
  if (role && user.role !== role) {
    return <Navigate to="/" replace />;
  }

  // Authorized
  return children;
};

export default ProtectedRoute;
