import { useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Toast from "./components/Toast";
import AuthModal from "./components/AuthModal";
import SearchPage from "./pages/SearchPage";
import CategoriesPage from "./pages/CategoriesPage";
import HistoryPage from "./pages/HistoryPage";
import OffersPage from "./pages/OffersPage";

export default function App() {
  const [tab, setTab] = useState("search");
  const [query, setQuery] = useState("");
  const [submitted, setSubmitted] = useState("");
  const [auth, setAuth] = useState("");
  const [saved, setSaved] = useState([]);
  const [notice, setNotice] = useState("");
  const [history, setHistory] = useState([
    "boAt Airdopes 141",
    "iPhone 15",
    "Sony WH-CH520",
  ]);

  const search = (value = query) => {
    const q = value.trim();
    if (!q) return;

    setQuery(q);
    setSubmitted(q);
    setTab("search");
    setHistory((old) =>
      [q, ...old.filter((x) => x.toLowerCase() !== q.toLowerCase())].slice(0, 8)
    );
  };

  const selectCategory = (c) =>
    search(c === "All products" ? "Popular products" : c);

  const toggleSave = (id) =>
    setSaved((old) =>
      old.includes(id) ? old.filter((x) => x !== id) : [...old, id]
    );

  let page;
  if (tab === "categories") {
    page = <CategoriesPage onSelect={selectCategory} />;
  } else if (tab === "history") {
    page = <HistoryPage history={history} onSearch={search} />;
  } else if (tab === "offers") {
    page = <OffersPage onNavigate={setTab} onNotice={setNotice} />;
  } else {
    page = (
      <SearchPage
        query={query}
        setQuery={setQuery}
        submitted={submitted}
        onSearch={search}
        onNavigate={setTab}
        saved={saved}
        onSave={toggleSave}
        onNotice={setNotice}
      />
    );
  }

  return (
    <div className="app-shell">
      <Header
        activeTab={tab}
        onNavigate={setTab}
        onAuth={setAuth}
        onNotice={setNotice}
      />
      <main>{page}</main>
      <Footer />
      <Toast message={notice} onClose={() => setNotice("")} />
      <AuthModal
        mode={auth}
        onClose={() => setAuth("")}
        onSwitch={setAuth}
        onNotice={setNotice}
      />
    </div>
  );
}