import React, { useState, useEffect } from "react";
import {
  getWellnessServices,
  createWellnessService,
  updateWellnessService,
  deleteWellnessService,
} from "../services/Api";
import "bootstrap/dist/css/bootstrap.min.css";

const outerStyles = {
  minHeight: "100vh",
  minWidth: "100vw",
  background: "linear-gradient(135deg, #e3f2fd 0%, #bbdefb 100%)", // soft blue gradient
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: "2rem",
};

const styles = {
  container: {
    width: "100%",
    maxWidth: "700px",
    background: "#ffffff",
    borderRadius: "20px",
    padding: "2rem",
    boxShadow: "0 8px 24px rgba(0,0,0,0.15)", // highlight effect
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    color: "#0e2f3f",
  },
  heading: {
    fontSize: "2rem",
    fontWeight: "700",
    marginBottom: "1.5rem",
    borderBottom: "3px solid #2196f3",
    paddingBottom: "0.5rem",
    color: "#1565c0",
    textAlign: "center",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
    padding: "1.5rem",
    borderRadius: "12px",
    background: "#f9fbff",
    boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
  },
  input: {
    padding: "12px 15px",
    borderRadius: "10px",
    border: "1.5px solid #cfd9e6",
    fontSize: "1rem",
    color: "#1a334f",
    outline: "none",
  },
  inputFocus: {
    borderColor: "#2196f3",
    boxShadow: "0 0 8px rgba(33,150,243,0.4)",
  },
  button: {
    padding: "14px",
    borderRadius: "12px",
    fontWeight: "700",
    fontSize: "1rem",
    backgroundImage: "linear-gradient(135deg, #2196f3 0%, #1976d2 100%)",
    color: "#fff",
    border: "none",
    cursor: "pointer",
    marginTop: "0.5rem",
    boxShadow: "0 4px 12px rgba(33, 150, 243, 0.4)",
  },
  toggleButton: {
    marginTop: "1.5rem",
    padding: "10px 20px",
    borderRadius: "10px",
    fontWeight: "600",
    fontSize: "1rem",
    backgroundColor: "#e3f2fd",
    border: "1px solid #90caf9",
    color: "#0d47a1",
    cursor: "pointer",
    transition: "all 0.3s ease",
    display: "block",
    marginLeft: "auto",
    marginRight: "auto",
  },
  tableContainer: {
    marginTop: "1.5rem",
    background: "#ffffff",
    borderRadius: "12px",
    padding: "1rem",
    boxShadow: "0 4px 14px rgba(0,0,0,0.1)",
    overflowX: "auto",
  },
  table: {
    width: "100%",
    borderCollapse: "separate",
    borderSpacing: "0 10px",
    fontSize: "1rem",
    color: "#0e2f3f",
  },
  th: {
    background: "#1976d2",
    color: "#fff",
    padding: "12px 16px",
    borderRadius: "8px",
    textAlign: "left",
  },
  td: {
    padding: "12px 16px",
    background: "#f4f7fb",
    borderRadius: "8px",
  },
  actionsCell: {
    display: "flex",
    gap: "8px",
  },
  actionBtn: {
    padding: "8px 14px",
    borderRadius: "8px",
    fontWeight: "600",
    fontSize: "0.9rem",
    border: "none",
    cursor: "pointer",
    color: "#fff",
  },
  editBtn: {
    backgroundColor: "#fbc02d",
    color: "#0e2f3f",
  },
  deleteBtn: {
    backgroundColor: "#e53935",
  },
};

const WellnessServices = () => {
  const [services, setServices] = useState([]);
  const [form, setForm] = useState({
    serviceName: "",
    description: "",
    duration: "",
    fee: "",
  });
  const [editId, setEditId] = useState(null);
  const [inputFocused, setInputFocused] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [showServices, setShowServices] = useState(false);

  useEffect(() => {
    fetchServices();
  }, []);

  async function fetchServices() {
    setError("");
    try {
      const response = await getWellnessServices();
      setServices(response.data);
    } catch {
      setError("Failed to load services.");
    }
  }

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.serviceName || !form.description || !form.duration || !form.fee) {
      setError("All fields are required.");
      return;
    }
    setLoading(true);
    setError("");
    setSuccess("");
    const payload = {
      name: form.serviceName,
      description: form.description,
      duration: form.duration,
      fee: form.fee,
    };
    try {
      if (editId) {
        await updateWellnessService(editId, payload);
        setSuccess("Service updated successfully.");
        setEditId(null);
      } else {
        await createWellnessService(payload);
        setSuccess("Service created successfully.");
      }
      setForm({ serviceName: "", description: "", duration: "", fee: "" });
      fetchServices();
    } catch {
      setError("Failed to save service.");
    }
    setLoading(false);
  }

  function handleEdit(service) {
    setEditId(service.id);
    setForm({
      serviceName: service.name || "",
      description: service.description || "",
      duration: service.duration || "",
      fee: service.fee || "",
    });
  }

  async function handleDelete(id) {
    if (!window.confirm("Are you sure you want to delete this service?"))
      return;
    setLoading(true);
    setError("");
    setSuccess("");
    try {
      await deleteWellnessService(id);
      if (editId === id) setEditId(null);
      setSuccess("Service deleted successfully.");
      fetchServices();
    } catch {
      setError("Failed to delete service.");
    }
    setLoading(false);
  }

  return (
    <div style={outerStyles}>
      <div style={styles.container}>
        <h2 style={styles.heading}>Wellness Services</h2>
        {error && <div style={{ color: "#e53935" }}>{error}</div>}
        {success && <div style={{ color: "#388e3c" }}>{success}</div>}

        <form style={styles.form} onSubmit={handleSubmit}>
          <input
            type="text"
            name="serviceName"
            placeholder="Service Name"
            value={form.serviceName}
            onChange={handleChange}
            onFocus={() => setInputFocused("serviceName")}
            onBlur={() => setInputFocused("")}
            style={{
              ...styles.input,
              ...(inputFocused === "serviceName" ? styles.inputFocus : {}),
            }}
            required
          />
          <input
            type="text"
            name="description"
            placeholder="Description"
            value={form.description}
            onChange={handleChange}
            onFocus={() => setInputFocused("description")}
            onBlur={() => setInputFocused("")}
            style={{
              ...styles.input,
              ...(inputFocused === "description" ? styles.inputFocus : {}),
            }}
            required
          />
          <input
            type="text"
            name="duration"
            placeholder="Duration (e.g., 5 days, 2 weeks)"
            value={form.duration}
            onChange={handleChange}
            onFocus={() => setInputFocused("duration")}
            onBlur={() => setInputFocused("")}
            style={{
              ...styles.input,
              ...(inputFocused === "duration" ? styles.inputFocus : {}),
            }}
            required
          />
          <input
            type="number"
            step="0.01"
            name="fee"
            placeholder="Fee (e.g., 100.00)"
            value={form.fee}
            onChange={handleChange}
            onFocus={() => setInputFocused("fee")}
            onBlur={() => setInputFocused("")}
            style={{
              ...styles.input,
              ...(inputFocused === "fee" ? styles.inputFocus : {}),
            }}
            required
          />
          <button type="submit" style={styles.button} disabled={loading}>
            {editId ? "Update Service" : "Create Service"}
          </button>
        </form>

        <button
          type="button"
          style={styles.toggleButton}
          onClick={() => setShowServices((prev) => !prev)}
        >
          {showServices ? "Hide Services ▲" : "View Services ▼"}
        </button>

        {showServices && (
          <div style={styles.tableContainer}>
            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.th}>ID</th>
                  <th style={styles.th}>Service Name</th>
                  <th style={styles.th}>Description</th>
                  <th style={styles.th}>Duration</th>
                  <th style={styles.th}>Fee</th>
                  <th style={styles.th}>Action</th>
                </tr>
              </thead>
              <tbody>
                {services.length === 0 ? (
                  <tr>
                    <td colSpan={6} style={{ textAlign: "center" }}>
                      No wellness services found.
                    </td>
                  </tr>
                ) : (
                  services.map((service) => (
                    <tr key={service.id}>
                      <td style={styles.td}>{service.id}</td>
                      <td style={styles.td}>{service.name}</td>
                      <td style={styles.td}>{service.description}</td>
                      <td style={styles.td}>{service.duration}</td>
                      <td style={styles.td}>{service.fee}</td>
                      <td style={{ ...styles.td, ...styles.actionsCell }}>
                        <button
                          onClick={() => handleEdit(service)}
                          disabled={loading}
                          style={{ ...styles.actionBtn, ...styles.editBtn }}
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(service.id)}
                          disabled={loading}
                          style={{ ...styles.actionBtn, ...styles.deleteBtn }}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default WellnessServices;
