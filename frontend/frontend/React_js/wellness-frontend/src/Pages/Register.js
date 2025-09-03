import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerUser } from "../services/Api";
import "bootstrap/dist/css/bootstrap.min.css";

const Register = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "PATIENT",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await registerUser(form);
      alert("✅ Registration successful! Please login.");
      navigate("/login");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "❌ Registration failed. Please check your inputs."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div
        className="card shadow-lg p-4"
        style={{
          width: "100%",
          maxWidth: "450px",
          borderRadius: "15px",
          border: "2px solid #198754",
        }}
      >
        <h3 className="mb-4 text-center text-success fw-bold">📝 Register</h3>

        {error && <div className="alert alert-danger fw-semibold">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="name" className="form-label fw-semibold">
              👤 Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              className="form-control border-success"
              value={form.name}
              onChange={handleChange}
              required
              placeholder="Your full name"
            />
          </div>

          <div className="mb-3">
            <label htmlFor="email" className="form-label fw-semibold">
              📧 Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              className="form-control border-success"
              value={form.email}
              onChange={handleChange}
              required
              placeholder="you@example.com"
            />
          </div>

          <div className="mb-3">
            <label htmlFor="password" className="form-label fw-semibold">
              🔑 Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              className="form-control border-success"
              value={form.password}
              onChange={handleChange}
              required
              minLength={6}
              placeholder="Choose a strong password"
            />
          </div>

          <div className="mb-4">
            <label htmlFor="role" className="form-label fw-semibold">
              🎭 Role
            </label>
            <select
              id="role"
              name="role"
              className="form-select border-success"
              value={form.role}
              onChange={handleChange}
              required
            >
              <option value="PATIENT">Patient</option>
              <option value="DOCTOR">Doctor</option>
              <option value="WELLNESS_PROVIDER">Wellness Provider</option>
              <option value="ADMIN">Admin</option>
            </select>
          </div>

          <button
            type="submit"
            className="btn btn-success w-100 fw-bold shadow-sm"
            disabled={loading}
          >
            {loading ? "⏳ Registering..." : "✔️ Register"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Register;
