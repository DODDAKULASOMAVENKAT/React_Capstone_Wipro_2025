import React, { useEffect, useState } from "react";
import {
  getEnrollments,
  createEnrollment,
  updateEnrollment,
  deleteEnrollment,
  getAllPatients,
  getWellnessServices,
} from "../services/Api";
import "bootstrap/dist/css/bootstrap.min.css";

const EnrollmentsCRUD = () => {
  const [enrollments, setEnrollments] = useState([]);
  const [patients, setPatients] = useState([]);
  const [services, setServices] = useState([]);

  const [form, setForm] = useState({
    id: null,
    patientId: "",
    serviceId: "",
    startDate: "",
    endDate: "",
    progress: 0,
  });

  const [loading, setLoading] = useState(false);
  const [loadingEnrollments, setLoadingEnrollments] = useState(true);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  useEffect(() => {
    const fetchInitialData = async () => {
      setLoadingEnrollments(true);
      try {
        const [enrRes, patRes, serRes] = await Promise.all([
          getEnrollments(),
          getAllPatients(),
          getWellnessServices(),
        ]);
        setEnrollments(enrRes.data);
        setPatients(patRes.data);
        setServices(serRes.data);
      } catch (err) {
        setError("⚠️ Failed to load data.");
      } finally {
        setLoadingEnrollments(false);
      }
    };
    fetchInitialData();
  }, []);

  const clearForm = () => {
    setForm({
      id: null,
      patientId: "",
      serviceId: "",
      startDate: "",
      endDate: "",
      progress: 0,
    });
    setError(null);
    setSuccess(null);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: name === "progress" ? Number(value) : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const payload = {
        patientId: Number(form.patientId),
        serviceId: Number(form.serviceId),
        startDate: form.startDate,
        endDate: form.endDate,
        progress: form.progress,
      };

      if (form.id) {
        await updateEnrollment(form.id, payload);
        setSuccess("✅ Enrollment updated successfully!");
      } else {
        await createEnrollment(payload);
        setSuccess("✅ Enrollment created successfully!");
      }

      clearForm();
      const res = await getEnrollments();
      setEnrollments(res.data);
    } catch (err) {
      setError("❌ Failed to save enrollment.");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (enroll) => {
    setForm({
      id: enroll.id,
      patientId: enroll.patientId || "",
      serviceId: enroll.serviceId || "",
      startDate: enroll.startDate || "",
      endDate: enroll.endDate || "",
      progress: enroll.progress || 0,
    });
    setError(null);
    setSuccess(null);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("⚠️ Are you sure to delete this enrollment?")) return;
    setLoading(true);
    try {
      await deleteEnrollment(id);
      setSuccess("🗑️ Enrollment deleted.");
      if (form.id === id) clearForm();
      const res = await getEnrollments();
      setEnrollments(res.data);
    } catch (err) {
      setError("❌ Failed to delete enrollment.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="container my-4 p-4 rounded shadow"
      style={{ backgroundColor: "#f4fdf8", border: "2px solid #27ae60" }}
    >
      <h2 className="mb-4 text-center text-success fw-bold">
        {form.id ? "✏️ Edit Enrollment" : "➕ Enrollment Form"}
      </h2>

      {error && <div className="alert alert-danger fw-semibold">{error}</div>}
      {success && (
        <div className="alert alert-success fw-semibold">{success}</div>
      )}

      <form
        onSubmit={handleSubmit}
        className="border rounded p-4 bg-white shadow-sm mb-4"
      >
        <div className="row g-3 mb-3">
          <div className="col-md-6">
            <label className="form-label fw-semibold">Patient</label>
            <select
              name="patientId"
              value={form.patientId}
              onChange={handleChange}
              required
              className="form-select border-success"
            >
              <option value="">-- Select Patient --</option>
              {patients.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} ({p.email})
                </option>
              ))}
            </select>
          </div>

          <div className="col-md-6">
            <label className="form-label fw-semibold">Wellness Service</label>
            <select
              name="serviceId"
              value={form.serviceId}
              onChange={handleChange}
              required
              className="form-select border-success"
            >
              <option value="">-- Select Service --</option>
              {services.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="row g-3 mb-3">
          <div className="col-md-6">
            <label className="form-label fw-semibold">Start Date</label>
            <input
              type="date"
              name="startDate"
              value={form.startDate}
              onChange={handleChange}
              required
              className="form-control border-success"
            />
          </div>

          <div className="col-md-6">
            <label className="form-label fw-semibold">End Date</label>
            <input
              type="date"
              name="endDate"
              value={form.endDate}
              onChange={handleChange}
              required
              className="form-control border-success"
            />
          </div>
        </div>

        <div className="mb-3">
          <label className="form-label fw-semibold">Progress (%)</label>
          <input
            type="number"
            name="progress"
            min="0"
            max="100"
            value={form.progress}
            onChange={handleChange}
            required
            className="form-control border-success"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="btn btn-success fw-bold me-2"
        >
          {loading
            ? form.id
              ? "Updating..."
              : "Creating..."
            : form.id
            ? "Update Enrollment"
            : "Create Enrollment"}
        </button>
        {form.id && (
          <button
            type="button"
            onClick={clearForm}
            className="btn btn-outline-secondary fw-bold"
          >
            Cancel Edit
          </button>
        )}
      </form>

      <h3 className="mt-4 text-success">📋 Enrollments List</h3>
      {loadingEnrollments ? (
        <p>Loading enrollments...</p>
      ) : error ? (
        <div className="alert alert-danger">{error}</div>
      ) : enrollments.length === 0 ? (
        <p>No enrollments found.</p>
      ) : (
        <div className="table-responsive border rounded shadow-sm mt-3">
          <table className="table table-striped table-bordered align-middle">
            <thead className="table-success text-dark">
              <tr>
                <th>ID</th>
                <th>Patient</th>
                <th>Service</th>
                <th>Start Date</th>
                <th>End Date</th>
                <th>Progress</th>
                <th style={{ minWidth: "140px" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {enrollments.map((enroll) => (
                <tr key={enroll.id}>
                  <td>{enroll.id}</td>
                  <td>{enroll.patient?.name || "Unknown"}</td>
                  <td>{enroll.service?.name || "Unknown"}</td>
                  <td>{enroll.startDate}</td>
                  <td>{enroll.endDate}</td>
                  <td>
                    <span className="badge bg-success">{enroll.progress}%</span>
                  </td>
                  <td>
                    <button
                      onClick={() => handleEdit(enroll)}
                      disabled={loading}
                      className="btn btn-sm btn-outline-success me-2"
                    >
                      ✏️ Edit
                    </button>
                    <button
                      onClick={() => handleDelete(enroll.id)}
                      disabled={loading}
                      className="btn btn-sm btn-outline-danger"
                    >
                      🗑️ Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default EnrollmentsCRUD;
