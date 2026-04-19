import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function BookService() {

  const navigate = useNavigate();
  const location = useLocation();

  const service = location.state;

  const userEmail = localStorage.getItem("userEmail");

  const [booking, setBooking] = useState({
    userName: "",
    phone: "",
    address: "",
    date: "",
    serviceName: service?.name || "",
    userEmail: userEmail || ""
  });


  // ================= INPUT =================

  const handleChange = (e) => {
    setBooking({
      ...booking,
      [e.target.name]: e.target.value
    });
  };


  // ================= SUBMIT =================

  const handleSubmit = async (e) => {

    e.preventDefault();

    if (
      !booking.userName ||
      !booking.phone ||
      !booking.address ||
      !booking.date
    ) {
      alert("Please fill all fields");
      return;
    }

    try {

      const response = await fetch(
        "https://localhost:7133/api/Booking",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(booking)
        }
      );

      if (response.ok) {

        alert("Booking Successful!");

        setBooking({
          userName: "",
          phone: "",
          address: "",
          date: "",
          serviceName: service?.name || "",
          userEmail: userEmail || ""
        });

        navigate("/user");

      } else {
        alert("Booking Failed!");
      }

    } catch (error) {
      console.log(error);
      alert("Server error");
    }

  };


  return (

    <div style={container}>

      {/* SERVICE CARD */}

      {service && (

        <div style={serviceCard}>

          {service.imageUrl && (

            <img
              src={service.imageUrl}
              alt={service.name}
              style={serviceImage}
            />

          )}

          <div>

            <h2>{service.name}</h2>

            <p>{service.description}</p>

            <h3 style={{ color: "#2563eb" }}>
              ₹ {service.price}
            </h3>

          </div>

        </div>

      )}


      {/* BOOKING FORM */}

      <div style={card}>

        <h2>Book Service</h2>

        <p style={email}>
          Logged in as: <b>{userEmail}</b>
        </p>

        <form onSubmit={handleSubmit}>

          <input
            style={input}
            name="userName"
            placeholder="Full Name"
            value={booking.userName}
            onChange={handleChange}
          />

          <input
            style={input}
            name="phone"
            placeholder="Phone Number"
            value={booking.phone}
            onChange={handleChange}
          />

          <textarea
            style={textarea}
            name="address"
            placeholder="Address"
            value={booking.address}
            onChange={handleChange}
          />

          <input
            style={input}
            type="date"
            name="date"
            value={booking.date}
            onChange={handleChange}
          />

          <button
            type="submit"
            style={button}
          >
            Confirm Booking
          </button>

        </form>

      </div>

    </div>

  );

}


/* ================= STYLES ================= */

const container = {
  padding: "30px",
  fontFamily: "Arial",
  maxWidth: "900px",
  margin: "auto"
};

const serviceCard = {
  display: "flex",
  gap: "20px",
  background: "white",
  padding: "20px",
  borderRadius: "10px",
  boxShadow: "0 3px 10px rgba(0,0,0,0.1)",
  marginBottom: "20px"
};

const serviceImage = {
  width: "200px",
  height: "140px",
  objectFit: "cover",
  borderRadius: "8px"
};

const card = {
  background: "white",
  padding: "25px",
  borderRadius: "10px",
  boxShadow: "0 3px 10px rgba(0,0,0,0.1)"
};

const input = {
  width: "100%",
  padding: "10px",
  marginTop: "12px",
  borderRadius: "6px",
  border: "1px solid #ddd"
};

const textarea = {
  width: "100%",
  padding: "10px",
  marginTop: "12px",
  borderRadius: "6px",
  border: "1px solid #ddd",
  minHeight: "80px"
};

const button = {
  marginTop: "20px",
  width: "100%",
  padding: "12px",
  background: "#2563eb",
  color: "white",
  border: "none",
  borderRadius: "6px",
  fontSize: "16px",
  cursor: "pointer"
};

const email = {
  background: "#f1f5f9",
  padding: "10px",
  borderRadius: "6px"
};

export default BookService;