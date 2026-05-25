import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

/** Cabecera con la navegación principal de la zona autenticada. */
export function Navbar() {
  const { user, menu, logout } = useAuth();
  const navigate = useNavigate();

  const linkClass = ({ isActive }) =>
    `text-sm transition-colors ${
      isActive ? "text-blue-700 font-semibold" : "text-gray-600 hover:text-gray-900"
    }`;

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const homeLink = user?.role === "admin" ? "/dashboard" : "/orders";

  return (
    <header
      role="banner"
      className="border-b border-gray-200 bg-white px-6 py-4"
    >
      <div className="flex w-full items-center justify-between">
        {/* Izquierda: Logo + Menú */}
        <div className="flex items-center gap-6">
          <Link
            to={homeLink}
            className="text-base font-bold tracking-widest text-gray-900"
          >
            SPA
          </Link>

          {menu && menu.length > 0 && (
            <nav aria-label="Principal" className="flex items-center gap-2">
              {menu.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `rounded-md px-3 py-1.5 text-sm transition-colors ${
                      isActive
                        ? "bg-blue-50 text-blue-700 font-semibold"
                        : "text-gray-600 hover:text-gray-900"
                    }`
                  }
                >
                  {item.name}
                </NavLink>
              ))}
            </nav>
          )}
        </div>

        {/* Derecha: Usuario + Logout */}
        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-600">
            {user?.name ?? user?.email}
          </span>
          <button
            onClick={handleLogout}
            className="rounded border border-gray-300 px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
            aria-label="Cerrar sesión"
          >
            Cerrar sesión
          </button>
        </div>
      </div>
    </header>
  );
}
