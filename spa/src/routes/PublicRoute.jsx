import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

/** Permite acceder solo si NO hay sesión. Si está autenticado, redirige al dashboard. */
export function PublicRoute({ children }) {
  const { isAuthenticated } = useAuth();
  return !isAuthenticated ? children : <Navigate to="/dashboard" replace />;
}
