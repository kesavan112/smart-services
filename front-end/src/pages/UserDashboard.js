import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { logout } from "../utils/auth";

function UserDashboard() {

  const navigate = useNavigate();

  const [services, setServices] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [serviceLoading, setServiceLoading] = useState(true);

  const userEmail = localStorage.getItem("userEmail");


  // ================= AUTH CHECK =================

  useEffect(() => {
    if (!userEmail) {
      navigate("/login");
    }
  }, [userEmail, navigate]);


  // ================= LOAD SERVICES =================

  useEffect(() => {

    fetch("https://localhost:7133/api/Service")
      .then(res => res.json())
      .then(data => setServices(data))
      .catch(() => setServices([]))
      .finally(() => setServiceLoading(false));

  }, []);



  // ================= LOAD BOOKINGS =================

  useEffect(() => {

    fetch("https://localhost:7133/api/Booking")
      .then(res => res.json())
      .then(data => {

        const userBookings =
          data.filter(b => b.userEmail === userEmail);

        setBookings(userBookings);

      })
      .catch(() => setBookings([]))
      .finally(() => setLoading(false));

  }, [userEmail]);



  // ================= DELETE =================

  const handleDelete = async (id) => {

    const res = await fetch(
      `https://localhost:7133/api/Booking/${id}`,
      { method: "DELETE" }
    );

    if (res.ok) {
      setBookings(bookings.filter(b => b.id !== id));
    }

  };



  return (

    <div style={{ fontFamily: "Arial", padding: "20px" }}>

      {/* HEADER */}

      <div style={headerStyle}>

        <h2>User Dashboard</h2>

        <div>

          <button style={navBtn}
            onClick={() => navigate("/services")}>
            Services
          </button>

          <button style={navBtn}
            onClick={() => navigate("/book")}>
            Book
          </button>

          <button style={navBtn}
            onClick={() => navigate("/feedback")}>
            Feedback
          </button>

          <button style={logoutBtn}
            onClick={() => logout(navigate)}>
            Logout
          </button>

        </div>

      </div>


      <p style={{ marginTop: "10px" }}>
        Logged in as: <b>{userEmail}</b>
      </p>


      {/* ================= SERVICES ================= */}

      <h2 style={{ marginTop: "30px" }}>
        Available Services
      </h2>

      {serviceLoading ? (

        <p>Loading services...</p>

      ) : (

        <div style={cardContainer}>

          {services.map(s => (

            <div key={s.id} style={card}>

              {s.imageUrl && (
                <img
                  src={s.imageUrl}
                  alt=""
                  style={image}
                />
              )}

              <h3>{s.serviceName}</h3>

              <p>{s.description}</p>

              <h4>₹ {s.price}</h4>

              <button
                style={bookBtn}
                onClick={() =>
                  navigate("/book", { state: s })
                }
              >
                Book Now
              </button>

            </div>

          ))}

        </div>

      )}


      {/* ================= BOOKINGS ================= */}

      <h2 style={{ marginTop: "40px" }}>
        My Bookings
      </h2>

      {loading ? (

        <p>Loading...</p>

      ) : bookings.length === 0 ? (

        <p>No bookings found</p>

      ) : (

        <table style={table}>

          <thead>

            <tr style={tableHeader}>
              <th style={th}>Service</th>
              <th style={th}>Date</th>
              <th style={th}>Status</th>
              <th style={th}>Action</th>
            </tr>

          </thead>

          <tbody>

            {bookings.map(b => (

              <tr key={b.id}>

                <td style={td}>{b.serviceName}</td>
                <td style={td}>{b.date}</td>
                <td style={td}>{b.status}</td>

                <td style={td}>

                  <button
                    style={deleteBtn}
                    onClick={() => handleDelete(b.id)}
                  >
                    Delete
                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      )}

    </div>

  );

}


/* ================= STYLES ================= */

const headerStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  background: "#1e293b",
  color: "white",
  padding: "15px",
  borderRadius: "8px"
};

const navBtn = {
  marginRight: "10px",
  padding: "8px 14px",
  background: "#3b82f6",
  color: "white",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer"
};

const logoutBtn = {
  padding: "8px 14px",
  background: "red",
  color: "white",
  border: "none",
  borderRadius: "5px"
};

const cardContainer = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill,250px)",
  gap: "20px"
};

const card = {
  border: "1px solid #ddd",
  padding: "15px",
  borderRadius: "10px",
  boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
};

const image = {
  width: "100%",
  height: "150px",
  borderRadius: "8px"
};

const bookBtn = {
  background: "green",
  color: "white",
  border: "none",
  padding: "8px",
  borderRadius: "5px",
  width: "100%",
  cursor: "pointer"
};

const deleteBtn = {
  background: "red",
  color: "white",
  border: "none",
  padding: "6px 12px",
  borderRadius: "5px"
};

const table = {
  width: "100%",
  borderCollapse: "collapse",
  marginTop: "10px"
};

const tableHeader = {
  background: "#1e293b",
  color: "white"
};

const th = {
  padding: "10px",
  textAlign: "left"
};

const td = {
  padding: "10px",
  borderBottom: "1px solid #ddd"
};

export default UserDashboard;