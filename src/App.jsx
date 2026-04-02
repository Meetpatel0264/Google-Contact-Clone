import { useEffect, useState } from "react";
import { Routes, Route, Link } from "react-router-dom";
import TopBar from "./components/TopBar";
import Sidebar from "./components/Sidebar";
import ContactForm from "./pages/ContactForm";
import ContactList from "./pages/ContactList";
import ContactDetail from "./pages/ContactDetail";
import PlaceholderPage from "./pages/PlaceholderPage";
import { getContacts, setContactsLS } from "./utils/localStorage";
import LabelPage from "./pages/LabelPage";
import { SEED } from "./data/seed";
import FrequentPage from "./pages/FrequentPage";
import TrashPage from "./pages/TrashPage";

const App = () => {
  const [q, setQ] = useState('');
  const [openSidebar, setOpenSidebar] = useState(false);
  const [contacts, setContacts] = useState(() => {
    const data = getContacts();
    return data.length ? data : SEED;
  });
  useEffect(() => {
    setContactsLS(contacts);
  }, [contacts]);

  return (
    <>
      <TopBar q={q} setQ={setQ} setOpenSidebar={setOpenSidebar} />
      <div className="app-layout">
         <Sidebar openSidebar={openSidebar} setOpenSidebar={setOpenSidebar} />
        <main className="main">
          <Routes>
            <Route path="/" element={<ContactList contacts={contacts} q={q} />} />
            <Route path="/contact/:id" element={<ContactDetail contacts={contacts} setContacts={setContacts} />} />
            <Route path="/new" element={<ContactForm contacts={contacts} setContacts={setContacts} />} />
            <Route path="/edit/:id" element={<ContactForm contacts={contacts} setContacts={setContacts} edit />} />
            <Route path="/directory" element={<PlaceholderPage icon="bi-building" title="Directory" desc="Your organization's contacts will appear here." />} />
            <Route path="/trash" element={<TrashPage contacts={contacts} setContacts={setContacts} />} />
            <Route path="/merge" element={<PlaceholderPage icon="bi-intersect" title="Merge & fix" desc="Duplicate contacts will appear here." />} />
            <Route path="/import" element={<PlaceholderPage icon="bi-upload" title="Import contacts" desc="Upload a CSV or vCard file." />} />
            <Route path="/export" element={<PlaceholderPage icon="bi-download" title="Export contacts" desc="Download your contacts as a CSV or vCard." />} />
            <Route path="/label/:name" element={<LabelPage contacts={contacts} />} />
            <Route path="/frequent" element={<FrequentPage contacts={contacts} />} />
          </Routes>
        </main>
      </div>

      <Link to="/new" className="fab d-flex d-md-none" title="New contact">
        <i className="bi bi-plus-lg"></i>
      </Link>
    </>
  );
};

export default App;

