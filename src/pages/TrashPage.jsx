import { Link } from "react-router-dom";
import { fullName } from "../utils/helpers";
import Avatar from "../components/Avatar";
import { setContactsLS } from "../utils/localStorage";

const TrashPage = ({ contacts, setContacts }) => {

  const restoreContact = (id) => {
    const confirmRestore = window.confirm("Restore this contact?");

    if (!confirmRestore) return;

    const updated = contacts.map(c =>
      c.id === id ? { ...c, trash: false } : c
    );

    setContacts(updated);
    setContactsLS(updated);
  };

  const deleteForever = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete permanently?"
    );

    if (!confirmDelete) return;

    const updated = contacts.filter(c => c.id !== id);

    setContacts(updated);
    setContactsLS(updated);
  };

  const trash = contacts.filter(c => c.trash);

  if (!trash.length) {
    return (
      <div className="empty-state">
        <i className="bi bi-trash"></i>
        <h3>Trash is empty</h3>
        <p>Deleted contacts will appear here</p>
      </div>
    );
  }

  return (
    <div className="page-contacts">
      <div className="contacts-toolbar">
        <h1>Trash</h1>
        <span style={{ fontSize: 13, color: 'var(--on-surface-variant)' }}>
          {trash.length} contacts
        </span>
      </div>

      {trash.map(c => (
        <div key={c.id} className="contact-row">

          <Avatar contact={c} />

          <div className="info">
            <div className="name">{fullName(c)}</div>
            <div className="sub">{c.email}</div>
          </div>

          <div className="row-actions">

            <button
              className="icon-btn"
              title="Restore"
              onClick={() => restoreContact(c.id)}
            >
              <i className="bi bi-arrow-counterclockwise"></i>
            </button>

            <button
              className="icon-btn"
              title="Delete forever"
              onClick={() => deleteForever(c.id)}
            >
              <i className="bi bi-x-circle"></i>
            </button>

          </div>
        </div>
      ))}
    </div>
  );
};

export default TrashPage;