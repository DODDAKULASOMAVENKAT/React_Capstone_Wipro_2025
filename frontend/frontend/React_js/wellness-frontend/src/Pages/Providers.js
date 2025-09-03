import React, { useState, useEffect } from "react";
import {
  getProviders,
  createProvider,
  updateProvider,
  deleteProvider,
} from "../services/Api";
import "bootstrap/dist/css/bootstrap.min.css";

const Providers = () => {
  const [providers, setProviders] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    specialization: "",
    password: "",
  });
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchProviders();
  }, []);

  const fetchProviders = async () => {
    const res = await getProviders();
    setProviders(res.data);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      if (editId) {
        await updateProvider(editId, form);
        setEditId(null);
      } else {
        await createProvider(form);
      }
      setForm({
        name: "",
        email: "",
        phone: "",
        specialization: "",
        password: "",
      });
      fetchProviders();
    } catch (err) {
      if (err.response && err.response.data) {
        setError(err.response.data);
      } else {
        setError("❌ Submission failed. Please try again.");
      }
    }
  };

  const handleEdit = (provider) => {
    setEditId(provider.id);
    setForm({
      name: provider.name || "",
      email: provider.email || "",
      phone: provider.phone || "",
      specialization: provider.specialization || "",
      password: "",
    });
  };

  const handleDelete = async (id) => {
    await deleteProvider(id);
    fetchProviders();
  };

  return (
    <div className="container my-5 p-4 bg-light rounded shadow">
      <h2 className="text-center text-success fw-bold mb-4">
        👩‍⚕️ Manage Providers
      </h2>

      {/* Form */}
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <h4 className="text-success fw-semibold mb-3">
            {editId ? "✏️ Update Provider" : "➕ Add Provider"}
          </h4>
          <form onSubmit={handleSubmit} className="row g-3">
            <div className="col-md-6">
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={form.name}
                onChange={handleChange}
                required
                className="form-control border-success"
              />
            </div>
            <div className="col-md-6">
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={form.email}
                onChange={handleChange}
                required
                className="form-control border-success"
              />
            </div>
            <div className="col-md-6">
              <input
                type="text"
                name="phone"
                placeholder="Phone"
                value={form.phone}
                onChange={handleChange}
                required
                className="form-control border-success"
              />
            </div>
            <div className="col-md-6">
              <input
                type="text"
                name="specialization"
                placeholder="Specialization"
                value={form.specialization}
                onChange={handleChange}
                required
                className="form-control border-success"
              />
            </div>
            <div className="col-md-12">
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={form.password}
                onChange={handleChange}
                required={!editId}
                className="form-control border-success"
              />
            </div>
            <div className="col-md-12 d-flex gap-2">
              <button type="submit" className="btn btn-success fw-bold">
                {editId ? "Update ✅" : "Create ✔️"}
              </button>
              {editId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditId(null);
                    setForm({
                      name: "",
                      email: "",
                      phone: "",
                      specialization: "",
                      password: "",
                    });
                  }}
                  className="btn btn-outline-secondary fw-bold"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
          {error && (
            <div className="alert alert-danger mt-3">
              {JSON.stringify(error)}
            </div>
          )}
        </div>
      </div>

      {/* Table */}
      <h4 className="text-success fw-semibold mb-3">📋 Providers List</h4>
      <div className="table-responsive shadow-sm">
        <table className="table table-striped table-bordered align-middle">
          <thead className="table-success">
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Specialization</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {providers.map((p) => (
              <tr key={p.id}>
                <td>{p.id}</td>
                <td>{p.name}</td>
                <td>{p.email}</td>
                <td>{p.phone}</td>
                <td>{p.specialization}</td>
                <td>
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-success me-2"
                    onClick={() => handleEdit(p)}
                  >
                    ✏️ Edit
                  </button>
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-danger"
                    onClick={() => handleDelete(p.id)}
                  >
                    🗑️ Delete
                  </button>
                </td>
              </tr>
            ))}
            {providers.length === 0 && (
              <tr>
                <td colSpan="6" className="text-center text-muted">
                  No providers found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Providers;
