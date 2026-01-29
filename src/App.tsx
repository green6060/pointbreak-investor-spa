import { useState, useEffect } from "react";
import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/layout/Footer";
import { HomePage } from "@/components/pages/HomePage";
import { AboutPage } from "@/components/pages/AboutPage";
import { ContactPage } from "@/components/pages/ContactPage";

export default function App() {
  const [activePage, setActivePage] = useState("home");

  // Force dark mode
  useEffect(() => {
    document.documentElement.classList.add("dark");
  }, []);

  // Scroll to top when page changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [activePage]);

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Navigation activePage={activePage} onPageChange={setActivePage} />

      <main className="flex-1">
        {activePage === "home" && <HomePage onPageChange={setActivePage} />}
        {activePage === "about" && <AboutPage />}
        {activePage === "contact" && <ContactPage />}
      </main>

      <Footer />
    </div>
  );
}
