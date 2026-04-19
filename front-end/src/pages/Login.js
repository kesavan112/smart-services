import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Login() {

  const navigate = useNavigate();

  const [user, setUser] = useState({
    email: "",
    password: ""
  });


  // ================= INPUT =================

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value
    });
  };


  // ================= LOGIN =================

  const handleLogin = async (e) => {

    e.preventDefault();

    if (!user.email || !user.password) {
      alert("Please enter email and password");
      return;
    }

    try {

      const response = await fetch(
        "https://localhost:7133/api/User/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(user)
        }
      );

      if (!response.ok) {
        alert("Invalid Credentials");
        return;
      }

      const data = await response.json();


      // STORE LOGIN
      localStorage.setItem("userEmail", data.email);
      localStorage.setItem("role", data.role);
      localStorage.setItem("userId", data.id);

      if (data.role === "Provider") {
        localStorage.setItem("providerName", data.name || "");
      }

      alert("Login Successful");


      // ROLE REDIRECT
      switch (data.role) {

        case "Admin":
          navigate("/admin");
          break;

        case "Provider":
          navigate("/provider");
          break;

        default:
          navigate("/user");
          break;
      }

    } catch (error) {
      console.log(error);
      alert("Server Error");
    }

  };


  return (

    <div style={container}>

      <div style={card}>

        <h2 style={{ textAlign: "center" }}>
          Login
        </h2>

        <form onSubmit={handleLogin}>

          <input
            style={input}
            name="email"
            placeholder="Enter Email"
            value={user.email}
            onChange={handleChange}
          />

          <input
            style={input}
            name="password"
            type="password"
            placeholder="Enter Password"
            value={user.password}
            onChange={handleChange}
          />

          <button style={button} type="submit">
            Login
          </button>

        </form>


        <p style={{ textAlign: "center" }}>
          Don't have account ?
        </p>

        <div style={{ textAlign: "center" }}>

          <Link to="/register" style={link}>
            Create New Account
          </Link>

        </div>

      </div>

    </div>

  );

}


/* ================= STYLES ================= */

const container = {
  height: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "#f1f5f9"
};

const card = {
  width: "350px",
  padding: "30px",
  background: "white",
  borderRadius: "10px",
  boxShadow: "0 5px 20px rgba(0,0,0,0.1)"
};

const input = {
  width: "100%",
  padding: "10px",
  marginTop: "15px",
  borderRadius: "5px",
  border: "1px solid #ccc"
};

const button = {
  width: "100%",
  padding: "10px",
  marginTop: "20px",
  background: "#2563eb",
  color: "white",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer",
  fontWeight: "bold"
};

const link = {
  color: "#2563eb",
  textDecoration: "none",
  fontWeight: "bold"
};

export default Login;