import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Register() {

  const navigate = useNavigate();

  const [user, setUser] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    role: "User"
  });


  // INPUT CHANGE
  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value
    });
  };


  // REGISTER SUBMIT
  const handleSubmit = async (e) => {

    e.preventDefault();

    if (
      !user.name.trim() ||
      !user.email.trim() ||
      !user.phone.trim() ||
      !user.password.trim()
    ) {
      alert("Please fill all fields");
      return;
    }

    try {

      const response = await fetch(
        "https://localhost:7133/api/User/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(user)
        }
      );

      if (!response.ok) {
        alert("Registration Failed");
        return;
      }

      const text = await response.text();

      let data;

      try {
        data = JSON.parse(text);
      }
      catch {
        data = {
          message: text,
          email: user.email,
          role: user.role,
          name: user.name
        };
      }

      alert("Registration Successful");


      // STORE USER
      localStorage.setItem("userEmail", data.email);
      localStorage.setItem("role", data.role);
      localStorage.setItem("userId", data.id || "");

      if (data.role === "Provider") {
        localStorage.setItem("providerName", data.name || "");
      }


      // RESET
      setUser({
        name: "",
        email: "",
        phone: "",
        password: "",
        role: "User"
      });


      // REDIRECT
      if (data.role === "Admin") {
        navigate("/admin");
      }
      else if (data.role === "Provider") {
        navigate("/provider");
      }
      else {
        navigate("/user");
      }

    }
    catch (error) {
      console.log(error);
      alert("Server error");
    }

  };


  return (

    <div style={container}>

      <div style={card}>

        <h2 style={title}>
          Create Account
        </h2>

        <form onSubmit={handleSubmit}>

          <input
            style={input}
            name="name"
            placeholder="Full Name"
            value={user.name}
            onChange={handleChange}
          />

          <input
            style={input}
            name="email"
            placeholder="Email"
            value={user.email}
            onChange={handleChange}
          />

          <input
            style={input}
            name="phone"
            placeholder="Phone"
            value={user.phone}
            onChange={handleChange}
          />

          <input
            style={input}
            name="password"
            type="password"
            placeholder="Password"
            value={user.password}
            onChange={handleChange}
          />

          <select
            style={input}
            name="role"
            value={user.role}
            onChange={handleChange}
          >
            <option value="User">User</option>
            <option value="Admin">Admin</option>
            <option value="Provider">Provider</option>
          </select>

          <button style={button} type="submit">
            Register
          </button>

        </form>


        <p style={footerText}>
          Already have account?
        </p>

        <div style={{ textAlign: "center" }}>
          <Link to="/login" style={link}>
            Login Here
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
  width: "380px",
  padding: "30px",
  background: "white",
  borderRadius: "10px",
  boxShadow: "0 5px 20px rgba(0,0,0,0.1)"
};

const title = {
  textAlign: "center",
  marginBottom: "20px"
};

const input = {
  width: "100%",
  padding: "10px",
  marginTop: "12px",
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

const footerText = {
  textAlign: "center",
  marginTop: "15px"
};

export default Register;