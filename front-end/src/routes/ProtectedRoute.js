import { Navigate } from "react-router-dom";

function ProtectedRoute({ children, allowedRoles }) {
  const role = localStorage.getItem("role");
  const userEmail = localStorage.getItem("userEmail");

  // ❌ Not logged in
  if (!userEmail) {
    return <Navigate to="/login" />;
  }

  // ❌ Wrong role access
  if (allowedRoles && !allowedRoles.includes(role)) {
    return <Navigate to="/unauthorized" />;
  }

  return children;
}

export default ProtectedRoute;