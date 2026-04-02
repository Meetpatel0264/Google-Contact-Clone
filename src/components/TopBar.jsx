import { Link } from "react-router-dom";

const TopBar = ({ q, setQ, setOpenSidebar }) => {
    return (
        <div className="topbar">

            <button
                className="icon-btn menu-btn"
                onClick={() => setOpenSidebar(prev => !prev)}
            >
                <i className="bi bi-list"></i>
            </button>
            <Link
                to="/"
                className="logo"
                style={{
                    textDecoration: 'none', color: 'inherit', display: 'flex', alignItems: 'center', gap: 8
                }}>
                <img src="/contact-img.png" alt="Contacts" style={{ height: 32, objectFit: "contain" }} />
                <svg height="28" viewBox="0 0 75 24">
                    <text y="20" fontSize="22" fill="#5f6368">
                        Contacts
                    </text>
                </svg>
            </Link>

            <div className="search-wrap">
                <i className="bi bi-search"></i>
                <input
                    className="search-input"
                    placeholder="Search"
                    value={q}
                    onChange={e => setQ(e.target.value)}
                />
            </div>

            <div className="topbar-actions">
                <button className="icon-btn"><i className="bi bi-question-circle"></i></button>
                <button className="icon-btn"><i className="bi bi-gear"></i></button>
                <button className="icon-btn"><i className="bi bi-grid-3x3-gap"></i></button>
                <button className="avatar-btn">Meet</button>
            </div>
        </div>
    );
};

export default TopBar;