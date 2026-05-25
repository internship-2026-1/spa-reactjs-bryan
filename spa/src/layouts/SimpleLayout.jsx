import PublicNavbar from "../modules/public/components/PublicNavbar";

/** Layout público con navbar de tienda. */
export function SimpleLayout({ children }) {
  return (
    <div className="flex min-h-screen flex-col">
      <PublicNavbar />
      <main className="flex-1">{children}</main>
    </div>
  );
}
