// src/utils/auth.js

export const logout = (navigate) => {
  try {
    // 🔥 Clear all stored login/session data
    localStorage.removeItem("userEmail");
    localStorage.removeItem("role");
    localStorage.removeItem("userId");
    localStorage.removeItem("providerName");

    // (optional safety) clear everything if you want full logout reset
    // localStorage.clear();

    // 🔥 Redirect to login page
    if (navigate) {
      navigate("/login");
    } else {
      window.location.href = "/login";
    }

  } catch (error) {
    console.log("Logout error:", error);

    // fallback redirect even if error happens
    window.location.href = "/login";
  }
};