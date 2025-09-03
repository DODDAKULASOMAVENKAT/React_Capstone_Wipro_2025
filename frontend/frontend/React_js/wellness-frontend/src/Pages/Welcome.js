import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const Welcome = () => (
  <div className="d-flex flex-column justify-content-center align-items-center vh-100 bg-light">
    <div
      className="card shadow-lg text-center p-5"
      style={{
        borderRadius: "20px",
        maxWidth: "600px",
        border: "2px solid #198754",
      }}
    >
      <h1 className="fw-bold text-success mb-3">Welcome to Wellness360</h1>
      <p className="text-muted fs-5">
        All-in-one hub for managing <strong>patients</strong>,{" "}
        <strong>appointments</strong>, and <strong>wellness services</strong>.
      </p>
    </div>
  </div>
);

export default Welcome;
