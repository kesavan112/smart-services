import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Logout() {
  const navigate = useNavigate();

  useEffect(() => {
    // 1. Clear all stored login data
    localStorage.removeItem("userEmail");
    localStorage.removeItem("role");
    localStorage.removeItem("userId");
    localStorage.removeItem("providerName");

    // 2. Redirect to login page
    navigate("/login");
  }, [navigate]);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Logging out...</h2>
    </div>
  );
}

export default Logout;