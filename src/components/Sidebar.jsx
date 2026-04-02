import { NavLink, Link } from "react-router-dom";

const Sidebar = ({ openSidebar, setOpenSidebar }) => {

  const navItems = [
    { to: '/', icon: 'bi-people', label: 'Contacts' },
    { to: '/frequent', icon: 'bi-clock-history', label: 'Frequently contacted' },
    { to: '/directory', icon: 'bi-building', label: 'Directory' },
  ];

  const labelItems = [
    { to: '/label/friends', icon: 'bi-bookmark', label: 'Friends' },
    { to: '/label/work', icon: 'bi-briefcase', label: 'Work' },
    { to: '/label/family', icon: 'bi-house-heart', label: 'Family' },
  ];

  return (
    <>
      {/* Overlay */}
      {openSidebar && (
        <div className="overlay" onClick={() => setOpenSidebar(false)}></div>
      )}

      <nav className={`sidebar ${openSidebar ? "open" : ""}`}>

        <Link to="/new" className="create-btn" onClick={() => setOpenSidebar(false)}>
          <i className="bi bi-plus"></i> Create contact
        </Link>

        {navItems.map(it => (
          <NavLink
            key={it.to}
            to={it.to}
            end
            onClick={() => setOpenSidebar(false)}
            className={({ isActive }) =>
              'nav-item' + (isActive ? ' active' : '')
            }
          >
            <i className={`bi ${it.icon}`}></i>
            <span>{it.label}</span>
          </NavLink>
        ))}

        <hr className="nav-divider" />

        <div className="nav-section-label">Labels</div>

        {labelItems.map(it => (
          <NavLink
            key={it.to}
            to={it.to}
            onClick={() => setOpenSidebar(false)}
            className={({ isActive }) =>
              'nav-item' + (isActive ? ' active' : '')
            }
          >
            <i className={`bi ${it.icon}`}></i>
            <span>{it.label}</span>
          </NavLink>
        ))}

        <hr className="nav-divider" />

        <NavLink to="/trash" onClick={() => setOpenSidebar(false)} className="nav-item">
          <i className="bi bi-trash"></i>
          <span>Trash</span>
        </NavLink>

        <NavLink to="/merge" onClick={() => setOpenSidebar(false)} className="nav-item">
          <i className="bi bi-intersect"></i>
          <span>Merge & fix</span>
        </NavLink>

        <NavLink to="/import" onClick={() => setOpenSidebar(false)} className="nav-item">
          <i className="bi bi-upload"></i>
          <span>Import</span>
        </NavLink>

        <NavLink to="/export" onClick={() => setOpenSidebar(false)} className="nav-item">
          <i className="bi bi-download"></i>
          <span>Export</span>
        </NavLink>

      </nav>
    </>
  );
};

export default Sidebar;