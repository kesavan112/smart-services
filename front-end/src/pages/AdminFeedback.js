import { useEffect, useState } from "react";

function AdminFeedback() {

  const [feedbacks, setFeedbacks] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [ratingFilter, setRatingFilter] = useState("all");

  useEffect(() => {
    loadFeedbacks();
  }, []);

  // ================= LOAD =================
  const loadFeedbacks = async () => {
    try {
      const res = await fetch("https://localhost:7133/api/Feedback");
      const data = await res.json();

      const list = Array.isArray(data) ? data : [];

      setFeedbacks(list);
      setFiltered(list);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  // ================= FILTER =================
  useEffect(() => {

    let result = [...feedbacks];

    // search filter
    if (search.trim()) {
      result = result.filter(f =>
        f.name?.toLowerCase().includes(search.toLowerCase()) ||
        f.message?.toLowerCase().includes(search.toLowerCase()) ||
        f.userEmail?.toLowerCase().includes(search.toLowerCase())
      );
    }

    // rating filter
    if (ratingFilter !== "all") {
      result = result.filter(f => f.rating === Number(ratingFilter));
    }

    setFiltered(result);

  }, [search, ratingFilter, feedbacks]);


  // ================= DELETE =================
  const deleteFeedback = async (id) => {

    if (!window.confirm("Delete this feedback?")) return;

    try {
      const res = await fetch(
        `https://localhost:7133/api/Feedback/${id}`,
        { method: "DELETE" }
      );

      if (res.ok) {
        const updated = feedbacks.filter(f => f.id !== id);
        setFeedbacks(updated);
        setFiltered(updated);
      }

    } catch (err) {
      console.log(err);
    }
  };


  return (
    <div style={styles.container}>

      <h2 style={{ marginBottom: "10px" }}>💬 Feedback Management</h2>

      {/* FILTER BAR */}
      <div style={styles.filterBar}>

        <input
          placeholder="Search name, email, message..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={styles.input}
        />

        <select
          value={ratingFilter}
          onChange={(e) => setRatingFilter(e.target.value)}
          style={styles.select}
        >
          <option value="all">All Ratings</option>
          <option value="5">⭐⭐⭐⭐⭐</option>
          <option value="4">⭐⭐⭐⭐</option>
          <option value="3">⭐⭐⭐</option>
          <option value="2">⭐⭐</option>
          <option value="1">⭐</option>
        </select>

        <button onClick={loadFeedbacks} style={styles.refreshBtn}>
          Refresh
        </button>

      </div>


      {/* TABLE */}
      {loading ? (
        <p>Loading feedbacks...</p>
      ) : filtered.length === 0 ? (
        <p>No feedback found</p>
      ) : (
        <table style={styles.table}>

          <thead>
            <tr style={styles.thead}>
              <th>Name</th>
              <th>Email</th>
              <th>Message</th>
              <th>Rating</th>
              <th>Date</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>

            {filtered.map(f => (
              <tr key={f.id} style={styles.tr}>

                <td>{f.name}</td>
                <td>{f.userEmail}</td>
                <td style={{ maxWidth: "200px" }}>{f.message}</td>

                <td>{"⭐".repeat(f.rating)}</td>

                <td>
                  {f.createdDate
                    ? new Date(f.createdDate).toLocaleString()
                    : "N/A"}
                </td>

                <td>
                  <button
                    onClick={() => deleteFeedback(f.id)}
                    style={styles.deleteBtn}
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

const styles = {

  container: {
    padding: "20px",
    fontFamily: "Arial"
  },

  filterBar: {
    display: "flex",
    gap: "10px",
    marginBottom: "15px"
  },

  input: {
    flex: 1,
    padding: "10px",
    border: "1px solid #ccc",
    borderRadius: "6px"
  },

  select: {
    padding: "10px",
    borderRadius: "6px"
  },

  refreshBtn: {
    background: "#2563eb",
    color: "white",
    border: "none",
    padding: "10px 15px",
    borderRadius: "6px",
    cursor: "pointer"
  },

  table: {
    width: "100%",
    borderCollapse: "collapse",
    marginTop: "10px"
  },

  thead: {
    background: "#1e293b",
    color: "white"
  },

  tr: {
    borderBottom: "1px solid #ddd"
  },

  deleteBtn: {
    background: "red",
    color: "white",
    border: "none",
    padding: "6px 10px",
    borderRadius: "5px",
    cursor: "pointer"
  }
};

export default AdminFeedback;