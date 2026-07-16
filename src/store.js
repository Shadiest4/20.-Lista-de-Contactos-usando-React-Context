const BASE_URL = "https://playground.4geeks.com/contact";
const AGENDA = "shadiest4";

export const initialStore = () => ({
  contacts: [],
  message: null,
});

export default function storeReducer(store, action = {}) {
  switch (action.type) {
    case "set_contacts":
      return { ...store, contacts: action.payload };

    case "set_message":
      return { ...store, message: action.payload };

    default:
      throw Error("Unknown action: " + action.type);
  }
}

// ── Actions (funciones async que hacen fetch y despachan) ──

export const getContacts = async (dispatch) => {
  const resp = await fetch(`${BASE_URL}/agendas/${AGENDA}/contacts`);
  const data = await resp.json();
  dispatch({ type: "set_contacts", payload: data.contacts ?? data });
};

export const createContact = async (dispatch, contact) => {
  const resp = await fetch(`${BASE_URL}/agendas/${AGENDA}/contacts`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...contact, name: contact.full_name }),
  });
  const data = await resp.json();
  await getContacts(dispatch);
  return data;
};

export const updateContact = async (dispatch, id, contact) => {
  const resp = await fetch(`${BASE_URL}/agendas/${AGENDA}/contacts/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...contact, name: contact.full_name }),
  });
  const data = await resp.json();
  await getContacts(dispatch);
  return data;
};

export const deleteContact = async (dispatch, id) => {
  await fetch(`${BASE_URL}/agendas/${AGENDA}/contacts/${id}`, {
    method: "DELETE",
  });
  await getContacts(dispatch);
};