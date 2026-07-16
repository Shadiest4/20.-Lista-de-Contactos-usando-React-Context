import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";
import { getContacts } from "../store";
import { ContactCard } from "../components/ContactCard";

export const Contact = () => {
  const { store, dispatch } = useGlobalReducer();
  const navigate = useNavigate();

  useEffect(() => {
    getContacts(dispatch);
  }, []);

  return (
    <div style={{ maxWidth: "720px", margin: "40px auto", padding: "0 16px" }}>
      <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: "16px" }}>
        <button
          onClick={() => navigate("/add")}
          style={{
            background: "#28a745",
            color: "#fff",
            border: "none",
            padding: "10px 20px",
            borderRadius: "6px",
            fontSize: "14px",
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          Add new contact
        </button>
      </div>

      <div style={{
        background: "#fff",
        border: "1px solid #ddd",
        borderRadius: "8px",
        overflow: "hidden",
      }}>
        {store.contacts.length === 0 ? (
          <p style={{ textAlign: "center", padding: "40px", color: "#aaa" }}>
            No contacts yet. Add one!
          </p>
        ) : (
          store.contacts.map((contact) => (
            <ContactCard key={contact.id} contact={contact} />
          ))
        )}
      </div>
    </div>
  );
};