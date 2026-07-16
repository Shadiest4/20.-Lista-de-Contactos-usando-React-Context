import React from "react";
import { useNavigate } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";
import { deleteContact } from "../store";

export const ContactCard = ({ contact }) => {
  const { dispatch } = useGlobalReducer();
  const navigate = useNavigate();

  const handleDelete = async () => {
    await deleteContact(dispatch, contact.id);
  };

  return (
    <div style={{
      display: "flex",
      alignItems: "center",
      padding: "16px 20px",
      borderBottom: "1px solid #eee",
      gap: "16px",
    }}>
      {/* Avatar */}
      <img
        src={`https://i.pravatar.cc/80?u=${contact.id}`}
        alt={contact.full_name}
        style={{ width: "64px", height: "64px", borderRadius: "50%", objectFit: "cover", flexShrink: 0 }}
      />

      {/* Info */}
      <div style={{ flex: 1 }}>
        <p style={{ fontWeight: 700, fontSize: "16px", margin: "0 0 4px" }}>{contact.name || contact.full_name}</p>
        {contact.address && (
          <p style={{ fontSize: "13px", color: "#555", margin: "2px 0" }}>📍 {contact.address}</p>
        )}
        {contact.phone && (
          <p style={{ fontSize: "13px", color: "#555", margin: "2px 0" }}>📞 {contact.phone}</p>
        )}
        {contact.email && (
          <p style={{ fontSize: "13px", color: "#2980b9", margin: "2px 0" }}>✉️ {contact.email}</p>
        )}
      </div>

      {/* Actions */}
      <div style={{ display: "flex", gap: "12px", flexShrink: 0 }}>
        <span
          onClick={() => navigate(`/edit/${contact.id}`)}
          style={{ cursor: "pointer", fontSize: "18px", color: "#555" }}
          title="Edit"
        >
          ✏️
        </span>
        <span
          onClick={handleDelete}
          style={{ cursor: "pointer", fontSize: "18px", color: "#c0392b" }}
          title="Delete"
        >
          🗑️
        </span>
      </div>
    </div>
  );
};