import React, { useMemo } from "react";
import { Link } from "react-router-dom";
import { fullName } from "../utils/helpers";
import Avatar from "../components/Avatar";

const FrequentPage = ({ contacts }) => {

  const favs = useMemo(() => {
    return contacts.filter(c => c.favorite);
  }, [contacts]);

  const grouped = useMemo(() => {
    const g = {};
    [...favs]
      .sort((a, b) => fullName(a).localeCompare(fullName(b)))
      .forEach(c => {
        const k = (c.last?.[0] || c.first?.[0] || "#").toUpperCase();
        (g[k] = g[k] || []).push(c);
      });
    return g;
  }, [favs]);

  if (!favs.length) {
    return (
      <div className="empty-state">
        <i className="bi bi-star"></i>
        <h3>No frequently contacted</h3>
        <p>Mark contacts as favorite ⭐</p>
      </div>
    );
  }

  return (
    <div className="page-contacts">
      
      <div className="contacts-toolbar">
        <h1>Frequently Contacted</h1>
        <span style={{ fontSize: 13, color: 'var(--on-surface-variant)' }}>
          {favs.length} contacts
        </span>
        <button className="sort-btn">
          <i className="bi bi-sort-alpha-down"></i> Name
        </button>
      </div>

      {Object.keys(grouped).sort().map(letter => (
        <div className="alpha-section" key={letter}>
          <div className="alpha-header">{letter}</div>

          {grouped[letter].map(c => (
            <Link to={`/contact/${c.id}`} key={c.id} className="contact-row">
              <Avatar contact={c} />

              <div className="info">
                <div className="name">{fullName(c)}</div>
                <div className="sub">{c.email}</div>
              </div>

              <div className="row-actions">
                <button className="icon-btn" onClick={e => e.preventDefault()}>
                  <i className="bi bi-envelope"></i>
                </button>
                <button className="icon-btn" onClick={e => e.preventDefault()}>
                  <i className="bi bi-telephone"></i>
                </button>
                <button className="icon-btn" onClick={e => e.preventDefault()}>
                  <i className="bi bi-three-dots-vertical"></i>
                </button>
              </div>
            </Link>
          ))}
        </div>
      ))}
    </div>
  );
};

export default FrequentPage;