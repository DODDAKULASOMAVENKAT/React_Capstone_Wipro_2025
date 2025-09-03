import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../services/Api";
import { useAuth } from "../context/AuthContext";
import "bootstrap/dist/css/bootstrap.min.css";

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await loginUser(form);
      const token = res.data.token;

      if (!token) throw new Error("No token received");

      localStorage.setItem("hc_token", token);
      login({ token, user: null });

      navigate("/");
    } catch (err) {
      setError("❌ Login failed. Please check your email and password.");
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
          maxWidth: "420px",
          border: "2px solid #27ae60",
          borderRadius: "15px",
        }}
      >
        <h3 className="mb-4 text-center text-success fw-bold">🔐 Login</h3>

        {error && <div className="alert alert-danger fw-semibold">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="email" className="form-label fw-semibold">
              📧 user name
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
              🔑 password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              className="form-control border-success"
              value={form.password}
              onChange={handleChange}
              required
              placeholder="Enter your password"
            />
          </div>

          <button
            type="submit"
            className="btn btn-success w-100 fw-bold shadow-sm"
            disabled={loading}
          >
            {loading ? "⏳ Logging in..." : "✔️ Login"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
