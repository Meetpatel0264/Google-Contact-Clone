import { Link } from "react-router-dom";
import { fullName } from "../utils/helpers";
import Avatar from "../components/Avatar";

const TrashPage = ({ contacts }) => {
  const trash = contacts.filter(c => c.trash);

  if (!trash.length) {
    return (
      <div className="empty-state">
        <i className="bi bi-trash"></i>
        <h3>Trash is empty</h3>
      </div>
    );
  }

  return (
    <div className="page-contacts">
      <h2>Trash</h2>

      {trash.map(c => (
        <div key={c.id} className="contact-row">
          <Avatar contact={c} />
          <div className="info">
            <div className="name">{fullName(c)}</div>
            <div className="sub">{c.email}</div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TrashPage;