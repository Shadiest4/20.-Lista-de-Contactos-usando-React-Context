import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";
import { createContact, updateContact } from "../store";

export const AddContact = () => {
  const { store, dispatch } = useGlobalReducer();
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditing = Boolean(id);

  const [form, setForm] = useState({
    full_name: "",
    email: "",
    phone: "",
    address: "",
  });

  // Si estamos editando, pre-llenamos el formulario
  useEffect(() => {
    if (isEditing) {
      const contact = store.contacts.find((c) => c.id === parseInt(id));
      if (contact) setForm({
        full_name: contact.name || contact.full_name || "",
        email: contact.email || "",
        phone: contact.phone || "",
        address: contact.address || "",
      });
    }
  }, [id, store.contacts]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    if (!form.full_name || !form.email) return;
    if (isEditing) {
      await updateContact(dispatch, id, form);
    } else {
      await createContact(dispatch, form);
    }
    navigate("/");
  };

  const inputStyle = {
    width: "100%",
    padding: "10px 12px",
    border: "1px solid #ccc",
    borderRadius: "6px",
    fontSize: "14px",
    outline: "none",
    boxSizing: "border-box",
  };

  const labelStyle = {
    display: "block",
    fontSize: "13px",
    fontWeight: 600,
    color: "#c0392b",
    marginBottom: "4px",
  };

  return (
    <div style={{ maxWidth: "600px", margin: "40px auto", padding: "0 16px" }}>
      <div style={{
        background: "#fff",
        border: "1px solid #ddd",
        borderRadius: "8px",
        padding: "40px",
      }}>
        <h2 style={{ textAlign: "center", marginBottom: "28px", fontWeight: 700 }}>
          {isEditing ? "Edit contact" : "Add a new contact"}
        </h2>

        <div style={{ marginBottom: "16px" }}>
          <label style={labelStyle}>Full Name</label>
          <input name="full_name" value={form.full_name} onChange={handleChange} placeholder="Full Name" style={inputStyle} />
        </div>

        <div style={{ marginBottom: "16px" }}>
          <label style={labelStyle}>Email</label>
          <input name="email" value={form.email} onChange={handleChange} placeholder="Enter email" style={inputStyle} />
        </div>

        <div style={{ marginBottom: "16px" }}>
          <label style={labelStyle}>Phone</label>
          <input name="phone" value={form.phone} onChange={handleChange} placeholder="Enter phone" style={inputStyle} />
        </div>

        <div style={{ marginBottom: "24px" }}>
          <label style={labelStyle}>Address</label>
          <input name="address" value={form.address} onChange={handleChange} placeholder="Enter address" style={inputStyle} />
        </div>

        <button
          onClick={handleSubmit}
          style={{
            width: "100%",
            padding: "12px",
            background: "#2980b9",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
            fontSize: "15px",
            fontWeight: 600,
            cursor: "pointer",
            marginBottom: "12px",
          }}
        >
          Save
        </button>

        <div style={{ textAlign: "center" }}>
          <span
            onClick={() => navigate("/")}
            style={{ color: "#2980b9", cursor: "pointer", fontSize: "13px" }}
          >
            or get back to contacts
          </span>
        </div>
      </div>
    </div>
  );
};