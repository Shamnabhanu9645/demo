import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { useNavigate } from "react-router-dom";

function Heman() {
  const navigate = useNavigate();

  return (
    <div
      className="d-flex align-items-center justify-content-center text-white"
      style={{
        height: "100vh",
        background: "linear-gradient(to right, #0f2027, #203a43, #2c5364)",
        flexDirection: "column",
        textAlign: "center",
        padding: "2rem",
      }}
    >
      <h1 className="display-3 mb-3" style={{ fontWeight: "bold" }}>
        📱 Mini Amazon
      </h1>

      <p className="lead mb-4" style={{ fontSize: "1.5rem" }}>
        Discover the latest phones, gadgets & smart tech at the best prices.
      </p>

      <button
        className="btn btn-warning btn-lg shadow"
        onClick={() =>
          navigate("/shop", { state: { message: "Welcome to Mini Amazon!" } })
        }
      >
        🛍 Start Shopping
      </button>
    </div>
  );
}

export default Heman;
