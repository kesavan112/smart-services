import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function ProviderDashboard() {

  const navigate = useNavigate();
  const providerName = localStorage.getItem("providerName");

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);


  // ================= LOAD DATA =================

  useEffect(() => {

    const fetchData = async () => {

      try {

        const res = await fetch("https://localhost:7133/api/Booking");
        const data = await res.json();

        const assignedJobs = Array.isArray(data)
          ? data.filter(b => b.providerName === providerName)
          : [];

        setBookings(assignedJobs);

      } catch (err) {
        console.log(err);
      }
      finally {
        setLoading(false);
      }

    };

    fetchData();

  }, [providerName]);


  // ================= UPDATE STATUS =================

  const updateStatus = async (id, status) => {

    try {

      const res = await fetch(
        `https://localhost:7133/api/Booking/${id}/status?status=${status}`,
        { method: "PUT" }
      );

      if (res.ok) {

        setBookings(prev =>
          prev.map(b =>
            b.id === id ? { ...b, status } : b
          )
        );

      }

    } catch (err) {
      console.log(err);
    }

  };


  // ================= LOGOUT =================

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };


  // ================= STATUS COLOR =================

  const getStatusStyle = (status) => {

    switch (status) {
      case "Accepted":
        return badgeGreen;

      case "Rejected":
        return badgeRed;

      case "InProgress":
        return badgeBlue;

      case "Completed":
        return badgeGray;

      default:
        return badgeYellow;
    }
  };


  return (

    <div style={container}>

      {/* HEADER */}

      <div style={header}>

        <div>
          <h2>Provider Dashboard</h2>
          <p>Welcome, <b>{providerName}</b></p>
        </div>

        <button
          style={logoutBtn}
          onClick={logout}
        >
          Logout
        </button>

      </div>


      {/* JOBS */}

      <div style={card}>

        <h3>My Assigned Jobs</h3>

        {loading ? (
          <p>Loading...</p>
        ) : bookings.length === 0 ? (
          <p>No jobs assigned</p>
        ) : (

          <table style={table}>

            <thead style={tableHeader}>
              <tr>
                <th>User</th>
                <th>Service</th>
                <th>Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>

              {bookings.map(b => (

                <tr key={b.id}>

                  <td>{b.userName || b.userEmail}</td>

                  <td>{b.serviceName}</td>

                  <td>{b.date}</td>

                  <td>
                    <span style={getStatusStyle(b.status)}>
                      {b.status}
                    </span>
                  </td>

                  <td>

                    <button
                      style={acceptBtn}
                      onClick={() => updateStatus(b.id, "Accepted")}
                    >
                      Accept
                    </button>

                    <button
                      style={rejectBtn}
                      onClick={() => updateStatus(b.id, "Rejected")}
                    >
                      Reject
                    </button>

                    <button
                      style={progressBtn}
                      onClick={() => updateStatus(b.id, "InProgress")}
                    >
                      In Progress
                    </button>

                    <button
                      style={completeBtn}
                      onClick={() => updateStatus(b.id, "Completed")}
                    >
                      Completed
                    </button>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        )}

      </div>

    </div>

  );

}


/* ================= STYLES ================= */

const container = {
  padding: "20px",
  fontFamily: "Arial"
};

const header = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  background: "#1e293b",
  color: "white",
  padding: "15px",
  borderRadius: "8px"
};

const logoutBtn = {
  background: "red",
  color: "white",
  border: "none",
  padding: "8px 15px",
  borderRadius: "5px"
};

const card = {
  marginTop: "20px",
  background: "white",
  padding: "20px",
  borderRadius: "8px",
  boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
};

const table = {
  width: "100%",
  marginTop: "15px",
  borderCollapse: "collapse"
};

const tableHeader = {
  background: "#1e293b",
  color: "white"
};


/* BUTTONS */

const acceptBtn = {
  background: "green",
  color: "white",
  marginRight: "5px"
};

const rejectBtn = {
  background: "red",
  color: "white",
  marginRight: "5px"
};

const progressBtn = {
  background: "#2563eb",
  color: "white",
  marginRight: "5px"
};

const completeBtn = {
  background: "black",
  color: "white"
};


/* BADGES */

const badgeGreen = {
  background: "green",
  color: "white",
  padding: "4px 8px",
  borderRadius: "5px"
};

const badgeRed = {
  background: "red",
  color: "white",
  padding: "4px 8px",
  borderRadius: "5px"
};

const badgeBlue = {
  background: "#2563eb",
  color: "white",
  padding: "4px 8px",
  borderRadius: "5px"
};

const badgeGray = {
  background: "gray",
  color: "white",
  padding: "4px 8px",
  borderRadius: "5px"
};

const badgeYellow = {
  background: "orange",
  color: "white",
  padding: "4px 8px",
  borderRadius: "5px"
};

export default ProviderDashboard;