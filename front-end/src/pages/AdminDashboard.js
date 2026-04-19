import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { logout } from "../utils/auth";

function AdminDashboard() {

  const navigate = useNavigate();

  const [bookings, setBookings] = useState([]);
  const [users, setUsers] = useState([]);
  const [services, setServices] = useState([]);

  const [service, setService] = useState({
    name: "",
    description: "",
    price: "",
    imageUrl: ""
  });

  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(true);

  // ================= LOAD DATA =================
  const loadData = async () => {
    try {

      const [bRes, uRes, sRes] = await Promise.all([
        fetch("https://localhost:7133/api/Booking"),
        fetch("https://localhost:7133/api/User"),
        fetch("https://localhost:7133/api/Service")
      ]);

      setBookings(await bRes.json());
      setUsers(await uRes.json());
      setServices(await sRes.json());

    }
    catch (err) {
      console.log(err);
    }
    finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // ================= INPUT =================
  const handleChange = (e) => {
    setService({
      ...service,
      [e.target.name]: e.target.value
    });
  };

  // ================= ADD UPDATE =================
  const handleSubmit = async (e) => {

    e.preventDefault();

    const serviceData = {
      ...service,
      price: Number(service.price)
    };

    try {

      if (editId) {

        await fetch(`https://localhost:7133/api/Service/${editId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(serviceData)
        });

        alert("Service Updated");

      } else {

        await fetch("https://localhost:7133/api/Service", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(serviceData)
        });

        alert("Service Added");
      }

      setService({
        name: "",
        description: "",
        price: "",
        imageUrl: ""
      });

      setEditId(null);
      loadData();

    }
    catch (err) {
      console.log(err);
    }
  };

  // ================= DELETE =================
  const deleteService = async (id) => {

    if (!window.confirm("Delete service?")) return;

    await fetch(`https://localhost:7133/api/Service/${id}`, {
      method: "DELETE"
    });

    loadData();
  };

  // ================= EDIT =================
  const editService = (s) => {

    setService({
      name: s.name,
      description: s.description,
      price: s.price,
      imageUrl: s.imageUrl
    });

    setEditId(s.id);
  };

  // ================= STATUS =================
  const updateStatus = async (id, status) => {

    await fetch(
      `https://localhost:7133/api/Booking/${id}/status?status=${status}`,
      { method: "PUT" }
    );

    loadData();
  };

  // ================= ASSIGN =================
  const assignProvider = async (id) => {

    const providerName = prompt("Enter provider name");

    if (!providerName) return;

    await fetch(
      `https://localhost:7133/api/Booking/assign/${id}`,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(providerName)
      }
    );

    loadData();
  };

  return (

    <div style={{ padding: "20px", fontFamily: "Arial" }}>

      {/* HEADER */}
      <div style={header}>

        <h2>Admin Dashboard</h2>

        <div>
          <button
            onClick={() => navigate("/admin-feedback")}
            style={{
              marginRight: "10px",
              background: "#2563eb",
              color: "white",
              padding: "8px",
              border: "none",
              borderRadius: "5px"
            }}
          >
            View Feedback
          </button>

          <button
            style={logoutBtn}
            onClick={() => logout(navigate)}
          >
            Logout
          </button>
        </div>

      </div>

      {loading && <p>Loading...</p>}

      {/* SERVICE FORM */}
      <div style={card}>
        <h3>Add / Update Service</h3>

        <form onSubmit={handleSubmit}>

          <input style={input} name="name" placeholder="Service Name"
            value={service.name} onChange={handleChange} />

          <input style={input} name="description" placeholder="Description"
            value={service.description} onChange={handleChange} />

          <input style={input} name="price" placeholder="Price"
            value={service.price} onChange={handleChange} />

          <input style={input} name="imageUrl" placeholder="Image URL"
            value={service.imageUrl} onChange={handleChange} />

          <button style={primaryBtn}>
            {editId ? "Update Service" : "Add Service"}
          </button>

        </form>
      </div>

      {/* SERVICES */}
      <h3>Services</h3>

      <div style={grid}>
        {services.map(s => (
          <div key={s.id} style={serviceCard}>

            <img
              src={s.imageUrl}
              alt={s.name}
              style={image}
            />

            <h4>{s.name}</h4>
            <p>{s.description}</p>
            <b>₹ {s.price}</b>

            <div>
              <button style={editBtn} onClick={() => editService(s)}>Edit</button>
              <button style={deleteBtn} onClick={() => deleteService(s.id)}>Delete</button>
            </div>

          </div>
        ))}
      </div>

      {/* BOOKINGS */}
      <h3>Bookings</h3>

      <table style={table}>
        <thead style={tableHeader}>
          <tr>
            <th>User</th>
            <th>Service</th>
            <th>Date</th>
            <th>Status</th>
            <th>Provider</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {bookings.map(b => (
            <tr key={b.id}>
              <td>{b.userEmail}</td>
              <td>{b.serviceName}</td>
              <td>{b.date}</td>
              <td>{b.status}</td>
              <td>{b.providerName || "Not Assigned"}</td>

              <td>
                <button style={approveBtn} onClick={() => updateStatus(b.id, "Approved")}>Approve</button>
                <button style={rejectBtn} onClick={() => updateStatus(b.id, "Rejected")}>Reject</button>
                <button style={assignBtn} onClick={() => assignProvider(b.id)}>Assign</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* USERS */}
      <h3>Users</h3>

      <table style={table}>
        <thead style={tableHeader}>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Role</th>
          </tr>
        </thead>

        <tbody>
          {users.map(u => (
            <tr key={u.id}>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>{u.phone}</td>
              <td>{u.role}</td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
}

/* ================= STYLES ================= */

const header = {
  display: "flex",
  justifyContent: "space-between",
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
  padding: "20px",
  background: "#fff",
  borderRadius: "8px",
  boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
};

const input = {
  display: "block",
  width: "100%",
  padding: "8px",
  marginTop: "10px"
};

const primaryBtn = {
  marginTop: "15px",
  padding: "8px",
  background: "#2563eb",
  color: "white",
  border: "none"
};

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill,250px)",
  gap: "20px"
};

const serviceCard = {
  padding: "10px",
  border: "1px solid #ddd",
  borderRadius: "8px"
};

const image = {
  width: "100%",
  height: "120px",
  objectFit: "cover"
};

const editBtn = { marginRight: "5px" };
const deleteBtn = { background: "red", color: "white" };
const approveBtn = { background: "green", color: "white", marginRight: "5px" };
const rejectBtn = { background: "red", color: "white", marginRight: "5px" };
const assignBtn = { background: "#2563eb", color: "white" };

const table = {
  width: "100%",
  marginTop: "15px",
  borderCollapse: "collapse"
};

const tableHeader = {
  background: "#1e293b",
  color: "white"
};

export default AdminDashboard;