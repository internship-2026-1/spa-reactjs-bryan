import { createContext, useContext, useState } from "react";
import { storageService } from "../services/utils/storageService";

const AuthContext = createContext(null);

const menusByRole = {
  admin: [
    { name: "Dashboard", path: "/dashboard", icon: "dashboard" },
    { name: "Productos", path: "/productos", icon: "box" },
    { name: "Categorías", path: "/categorias", icon: "tag" },
    { name: "Pedidos", path: "/orders", icon: "orders" },
    { name: "Usuarios", path: "/usuarios", icon: "users" },
    { name: "Integración", path: "/integracion", icon: "integration" },
  ],
  b2c: [
    { name: "Mis pedidos", path: "/orders", icon: "orders" },
  ],
  b2b: [
    { name: "Mis pedidos", path: "/orders", icon: "orders" },
  ],
};

/** Provider que mantiene la sesión del usuario y expone login/logout. */
export function AuthProvider({ children }) {
  const [user, setUser] = useState(storageService.getUser());
  const [token, setToken] = useState(storageService.getToken());
  const [role, setRole] = useState(() => storageService.getUser()?.role ?? null);
  const [menu, setMenu] = useState(() => {
    const stored = storageService.getUser();
    return stored ? (menusByRole[stored.role] ?? menusByRole.b2c) : null;
  });

  const login = (userData, accessToken, refreshToken) => {
    storageService.setUser(userData);
    storageService.setToken(accessToken);
    if (refreshToken) storageService.setRefreshToken(refreshToken);
    setUser(userData);
    setToken(accessToken);
    setRole(userData.role);
    setMenu(menusByRole[userData.role] ?? menusByRole.b2c);
  };

  const logout = () => {
    storageService.clear();
    setUser(null);
    setToken(null);
    setRole(null);
    setMenu(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        role,
        menu,
        login,
        logout,
        isAuthenticated: !!token,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

/** Hook para consumir el contexto de autenticación. */
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth debe usarse dentro de AuthProvider");
  return ctx;
}
