import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { starterContent } from "./data/content.js";
import { Footer, Header } from "./components/UI.jsx";
import AdminModal from "./components/AdminModal.jsx";
import HomePage from "./pages/HomePage.jsx";
import { ServicePage, SubPage } from "./pages/ServicePage.jsx";
import BookPage from "./pages/BookPage.jsx";

function useBelacContent() {
  const [content, setContent] = useState(starterContent);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("belac-creative-house-content-v7");
      if (saved) setContent(JSON.parse(saved));
    } catch (error) {
      console.warn("Could not load saved content", error);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("belac-creative-house-content-v7", JSON.stringify(content));
    } catch (error) {
      console.warn("Local storage limit reached. Production needs CMS + image storage.", error);
    }
  }, [content]);

  return [content, setContent];
}

export default function App() {
  const [page, setPage] = useState("home");
  const [adminOpen, setAdminOpen] = useState(false);
  const [content, setContent] = useBelacContent();

  const currentPage = useMemo(() => {
    if (content.pages[page]) return <ServicePage type={page} content={content} setPage={setPage} />;
    if (content.subpages[page]) return <SubPage type={page} content={content} setPage={setPage} />;
    if (page === "book") return <BookPage setPage={setPage} />;
    return <HomePage content={content} setPage={setPage} />;
  }, [page, content]);

  return (
    <div className="app">
      <Header page={page} setPage={setPage} setAdminOpen={setAdminOpen} brand={content.brand} />
      <AnimatePresence mode="wait">
        <motion.div key={page} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.35 }}>
          {currentPage}
        </motion.div>
      </AnimatePresence>
      <Footer setPage={setPage} brand={content.brand} />
      <AdminModal open={adminOpen} onClose={() => setAdminOpen(false)} content={content} setContent={setContent} />
    </div>
  );
}
