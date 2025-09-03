import React, { useState, useEffect } from "react";
import {
  registerPatient,
  loginPatient,
  getPatientById,
  updatePatientProfile,
  getHealthRecords,
  updateHealthRecords,
} from "../services/Api";
import "bootstrap/dist/css/bootstrap.min.css";

const Patients = () => {
  const [activeTab, setActiveTab] = useState("register");
  const [patientId, setPatientId] = useState(null);
  const [token, setToken] = useState("");
  const [patient, setPatient] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    dob: "",
    password: "",
  });
  const [healthRecords, setHealthRecords] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    if (!patientId || !token) return;
    const fetchPatient = async () => {
      try {
        const response = await getPatientById(patientId, token);
        setPatient(response.data);
        const recordsRes = await getHealthRecords(patientId, token);
        setHealthRecords(recordsRes.data.records);
      } catch {
        setErrorMessage("⚠️ Failed to fetch patient data.");
      }
    };
    fetchPatient();
  }, [patientId, token]);

  const handleRegister = async (e) => {
    e.preventDefault();
    setErrorMessage("");
    setLoading(true);
    try {
      const response = await registerPatient(patient);
      setPatientId(response.data.id);
      setActiveTab("login");
      alert("✅ Registered successfully! Please login.");
      setPatient((prev) => ({ ...prev, password: "" }));
    } catch {
      setErrorMessage("❌ Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setErrorMessage("");
    setLoading(true);
    try {
      const response = await loginPatient({
        email: patient.email,
        password: patient.password,
      });
      setToken(response.data.token);
      if (response.data.patientId) {
        setPatientId(response.data.patientId);
      }
      alert("✔️ Login successful!");
    } catch {
      setErrorMessage("❌ Login failed. Check your credentials.");
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateProfile = async () => {
    setErrorMessage("");
    setLoading(true);
    try {
      const response = await updatePatientProfile(patientId, patient, token);
      setPatient(response.data);
      alert("✅ Profile updated!");
    } catch {
      setErrorMessage("❌ Profile update failed.");
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateHealthRecords = async () => {
    setErrorMessage("");
    setLoading(true);
    try {
      const response = await updateHealthRecords(
        patientId,
        healthRecords,
        token
      );
      setHealthRecords(response.data.healthRecords);
      alert("✅ Health records updated!");
    } catch {
      setErrorMessage("❌ Failed to update health records.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-fluid d-flex align-items-center justify-content-center bg-light min-vh-100">
      <div
        className="card shadow-lg border-0 overflow-hidden"
        style={{ width: "950px", borderRadius: "20px" }}
      >
        <div className="row g-0">
          {/* Left side */}
          <div
            className="col-md-5 d-flex flex-column justify-content-center text-center text-white"
            style={{
              background: "linear-gradient(135deg, #6a11cb, #11998e)",
              padding: "2rem",
            }}
          >
            <h2 className="fw-bold mb-3">Welcome 👋</h2>
            <p className="fw-semibold">
              Manage your profile & health records securely
            </p>
            <img
              src="https://png.pngtree.com/png-clipart/20230415/original/pngtree-male-hospital-doctor-character-png-image_9032381.png"
              alt="doctor"
              className="img-fluid mt-3"
              style={{ maxHeight: "200px" }}
            />
          </div>

          {/* Right side */}
          <div className="col-md-7 p-4">
            <h3 className="fw-bold text-success mb-4">
              🏥 Health & Wellness Portal
            </h3>

            {/* Tabs */}
            <ul className="nav nav-tabs mb-3">
              <li className="nav-item">
                <button
                  className={`nav-link fw-semibold ${
                    activeTab === "register" ? "active text-success" : ""
                  }`}
                  onClick={() => setActiveTab("register")}
                >
                  ✍️ Register
                </button>
              </li>
              <li className="nav-item">
                <button
                  className={`nav-link fw-semibold ${
                    activeTab === "login" ? "active text-success" : ""
                  }`}
                  onClick={() => setActiveTab("login")}
                >
                  🔐 Login
                </button>
              </li>
            </ul>

            {errorMessage && (
              <div className="alert alert-danger fw-semibold">
                {errorMessage}
              </div>
            )}

            {/* Register Form */}
            {activeTab === "register" && (
              <form onSubmit={handleRegister}>
                <input
                  type="text"
                  className="form-control border-success mb-3"
                  placeholder="Full Name"
                  value={patient.name}
                  onChange={(e) =>
                    setPatient({ ...patient, name: e.target.value })
                  }
                  required
                  disabled={loading}
                />
                <input
                  type="email"
                  className="form-control border-success mb-3"
                  placeholder="Email"
                  value={patient.email}
                  onChange={(e) =>
                    setPatient({ ...patient, email: e.target.value })
                  }
                  required
                  disabled={loading}
                />
                <div className="input-group mb-3">
                  <input
                    type={showPassword ? "text" : "password"}
                    className="form-control border-success"
                    placeholder="Password"
                    value={patient.password}
                    onChange={(e) =>
                      setPatient({ ...patient, password: e.target.value })
                    }
                    required
                    disabled={loading}
                  />
                  <button
                    type="button"
                    className="btn btn-outline-secondary"
                    onClick={() => setShowPassword((prev) => !prev)}
                  >
                    {showPassword ? "🙈" : "👁️"}
                  </button>
                </div>
                <button
                  type="submit"
                  className="btn btn-success w-100 fw-bold shadow-sm"
                  disabled={loading}
                >
                  {loading ? "Registering..." : "✔️ Register"}
                </button>
              </form>
            )}

            {/* Login Form */}
            {activeTab === "login" && (
              <form onSubmit={handleLogin}>
                <input
                  type="email"
                  className="form-control border-success mb-3"
                  placeholder="Email"
                  value={patient.email}
                  onChange={(e) =>
                    setPatient({ ...patient, email: e.target.value })
                  }
                  required
                  disabled={loading}
                />
                <div className="input-group mb-3">
                  <input
                    type={showPassword ? "text" : "password"}
                    className="form-control border-success"
                    placeholder="Password"
                    value={patient.password}
                    onChange={(e) =>
                      setPatient({ ...patient, password: e.target.value })
                    }
                    required
                    disabled={loading}
                  />
                  <button
                    type="button"
                    className="btn btn-outline-secondary"
                    onClick={() => setShowPassword((prev) => !prev)}
                  >
                    {showPassword ? "🙈" : "👁️"}
                  </button>
                </div>
                <button
                  type="submit"
                  className="btn btn-success w-100 fw-bold shadow-sm"
                  disabled={loading}
                >
                  {loading ? "Logging in..." : "🔐 Login"}
                </button>
              </form>
            )}

            {/* Profile Section */}
            {token && patientId && (
              <>
                <h4 className="mt-4 text-success fw-bold border-bottom pb-2">
                  👤 Profile
                </h4>
                <input
                  className="form-control border-success mb-2"
                  placeholder="Name"
                  value={patient.name}
                  onChange={(e) =>
                    setPatient({ ...patient, name: e.target.value })
                  }
                  disabled={loading}
                />
                <input
                  className="form-control border-success mb-2"
                  placeholder="Phone"
                  value={patient.phone}
                  onChange={(e) =>
                    setPatient({ ...patient, phone: e.target.value })
                  }
                  disabled={loading}
                />
                <input
                  className="form-control border-success mb-2"
                  placeholder="Address"
                  value={patient.address}
                  onChange={(e) =>
                    setPatient({ ...patient, address: e.target.value })
                  }
                  disabled={loading}
                />
                <input
                  type="date"
                  className="form-control border-success mb-3"
                  value={patient.dob || ""}
                  onChange={(e) =>
                    setPatient({ ...patient, dob: e.target.value })
                  }
                  disabled={loading}
                />
                <button
                  onClick={handleUpdateProfile}
                  className="btn btn-outline-success fw-bold w-100 mb-4"
                  disabled={loading}
                >
                  Update Profile
                </button>

                {/* Health Records */}
                <h4 className="text-success fw-bold border-bottom pb-2">
                  🏥 Health Records
                </h4>
                <textarea
                  className="form-control border-success mb-3"
                  rows="4"
                  value={healthRecords}
                  onChange={(e) => setHealthRecords(e.target.value)}
                  disabled={loading}
                />
                <button
                  onClick={handleUpdateHealthRecords}
                  className="btn btn-outline-success fw-bold w-100"
                  disabled={loading}
                >
                  Update Health Records
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Patients;
