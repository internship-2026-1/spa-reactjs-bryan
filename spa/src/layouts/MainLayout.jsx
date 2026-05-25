import { Navbar } from "../components/layout/Navbar";
import { Footer } from "../components/layout/Footer";

/** Layout principal: navbar arriba, contenido al medio y footer abajo. */
export function MainLayout({ children }) {
  return (
    <div
      className="main-layout"
      style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}
    >
      <Navbar />
      <main role="main" style={{ flex: 1, padding: "1.5rem" }}>
        {children}
      </main>
      <Footer />
    </div>
  );
}
