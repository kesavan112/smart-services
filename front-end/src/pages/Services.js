import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Services() {

  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();


  // ================= LOAD SERVICES =================

  useEffect(() => {

    const loadServices = async () => {

      try {

        const res = await fetch("https://localhost:7133/api/Service");

        if (!res.ok) {
          setServices([]);
          return;
        }

        const data = await res.json();

        setServices(Array.isArray(data) ? data : []);

      }
      catch (err) {
        console.log("Service error:", err);
        setServices([]);
      }
      finally {
        setLoading(false);
      }

    };

    loadServices();

  }, []);



  return (

    <div style={container}>

      {/* HEADER */}

      <div style={header}>
        <h2>Our Services</h2>
        <p>Choose from our professional home services</p>
      </div>


      {/* SERVICES GRID */}

      {loading ? (

        <p style={{ textAlign: "center" }}>Loading services...</p>

      ) : services.length === 0 ? (

        <p style={{ textAlign: "center" }}>
          No services available
        </p>

      ) : (

        <div style={grid}>

          {services.map((s) => (

            <div
              key={s.id}
              style={card}
            >

              {s.imageUrl && (

                <img
                  src={s.imageUrl}
                  alt={s.name || "Service"}
                  style={image}
                />

              )}

              <div style={content}>

                <h3>{s.name || s.serviceName}</h3>

                <p style={description}>
                  {s.description}
                </p>

                <h3 style={price}>
                  ₹ {s.price}
                </h3>

                <button
                  style={button}
                  onClick={() => navigate("/book", { state: s })}
                >
                  Book Now
                </button>

              </div>

            </div>

          ))}

        </div>

      )}

    </div>

  );

}


/* ================= STYLES ================= */

const container = {
  padding: "30px",
  fontFamily: "Arial"
};

const header = {
  textAlign: "center",
  marginBottom: "25px"
};

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(260px,1fr))",
  gap: "25px"
};

const card = {
  background: "white",
  borderRadius: "12px",
  overflow: "hidden",
  boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  transition: "0.3s",
  cursor: "pointer"
};

const image = {
  width: "100%",
  height: "160px",
  objectFit: "cover"
};

const content = {
  padding: "15px"
};

const description = {
  minHeight: "40px",
  color: "#555"
};

const price = {
  color: "#2563eb",
  marginTop: "10px"
};

const button = {
  marginTop: "10px",
  width: "100%",
  padding: "10px",
  background: "#2563eb",
  color: "white",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
  fontWeight: "bold"
};

export default Services;