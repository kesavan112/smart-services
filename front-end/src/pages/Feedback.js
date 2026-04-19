import { useState } from "react";

function Feedback() {

  const userEmail = localStorage.getItem("userEmail");

  const [feedback, setFeedback] = useState({
    name: "",
    message: "",
    rating: 5,
    userEmail: userEmail || ""
  });

  const handleChange = (e) => {
    setFeedback({
      ...feedback,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    if (!feedback.name || !feedback.message) {
      alert("Please fill all fields");
      return;
    }

    try {

      const response = await fetch(
        "https://localhost:7133/api/Feedback",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(feedback)
        }
      );

      if (response.ok) {

        alert("Feedback Submitted Successfully!");

        setFeedback({
          name: "",
          message: "",
          rating: 5,
          userEmail: userEmail || ""
        });

      } else {
        alert("Failed to submit feedback");
      }

    } catch (error) {
      console.log(error);
      alert("Server Error");
    }

  };

  return (

    <div style={container}>

      <div style={card}>

        <h2 style={title}>Give Feedback</h2>

        <p style={email}>
          Logged in as: <b>{userEmail}</b>
        </p>

        <form onSubmit={handleSubmit}>

          <input
            style={input}
            name="name"
            placeholder="Your Name"
            value={feedback.name}
            onChange={handleChange}
            required
          />

          <textarea
            style={textarea}
            name="message"
            placeholder="Write your feedback..."
            value={feedback.message}
            onChange={handleChange}
            required
          />

          <select
            style={input}
            name="rating"
            value={feedback.rating}
            onChange={handleChange}
          >
            <option value="5">⭐⭐⭐⭐⭐ Excellent</option>
            <option value="4">⭐⭐⭐⭐ Good</option>
            <option value="3">⭐⭐⭐ Average</option>
            <option value="2">⭐⭐ Poor</option>
            <option value="1">⭐ Very Poor</option>
          </select>

          <button
            style={button}
            type="submit"
          >
            Submit Feedback
          </button>

        </form>

      </div>

    </div>

  );

}


/* Styles */

const container = {
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  height: "80vh",
  background: "#f5f7fb"
};

const card = {
  width: "420px",
  padding: "30px",
  borderRadius: "12px",
  boxShadow: "0 6px 18px rgba(0,0,0,0.1)",
  background: "white"
};

const title = {
  textAlign: "center",
  marginBottom: "10px"
};

const email = {
  textAlign: "center",
  color: "gray",
  marginBottom: "15px"
};

const input = {
  width: "100%",
  padding: "12px",
  marginTop: "12px",
  borderRadius: "6px",
  border: "1px solid #ddd",
  fontSize: "14px"
};

const textarea = {
  width: "100%",
  padding: "12px",
  marginTop: "12px",
  borderRadius: "6px",
  border: "1px solid #ddd",
  height: "110px",
  fontSize: "14px"
};

const button = {
  marginTop: "18px",
  width: "100%",
  padding: "12px",
  background: "#2563eb",
  color: "white",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
  fontWeight: "bold",
  fontSize: "15px"
};

export default Feedback;