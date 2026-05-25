import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Table, Button, SearchBar, FormField, Input } from "lib-components-react";
import { selectUsers, selectUsersLoading, fetchUsers } from "../../../store/slices/usersSlice";
import { apiService } from "../../../services";

const COLUMNS = [
  { key: "id", header: "ID" },
  { key: "name", header: "Nombre" },
  { key: "email", header: "Email" },
  { key: "role", header: "Rol" },
  { key: "status", header: "Estado" },
  { key: "createdAt", header: "Alta" },
];

/** Página de administración de usuarios. */
export default function Users() {
  const users = useSelector(selectUsers);
  const loading = useSelector(selectUsersLoading);
  const [query, setQuery] = useState("");

  const filtered = users.filter((u) => {
    const q = query.toLowerCase();
    return (
      u.name.toLowerCase().includes(q) ||
      u.email.toLowerCase().includes(q) ||
      u.role.toLowerCase().includes(q) ||
      u.status.toLowerCase().includes(q)
    );
  });

  const dispatch = useDispatch();
  const [showModal, setShowModal] = useState(false);

  useEffect(() => { dispatch(fetchUsers()); }, [dispatch]);
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState(null);
  const [form, setForm] = useState({
    name: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    role: "b2c",
  });

  const handleCreateUser = () => setShowModal(true);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setCreating(true);
    setError(null);
    try {
      await apiService.post("/user/api/v1/register/", {
        username: form.email.split("@")[0],
        email: form.email,
        password: form.password,
        first_name: form.name,
        last_name: form.lastName,
        phone: form.phone,
        role: form.role,
      }, { headers: { Authorization: null } });
      // Agregar al Redux local (temporal hasta tener endpoint de listado)
      dispatch({
        type: "users/addUser",
        payload: {
          id: Date.now(),
          name: `${form.name} ${form.lastName}`,
          email: form.email,
          role: form.role,
          status: "Activo",
          createdAt: new Date().toISOString().split("T")[0],
        },
      });
      setShowModal(false);
      setForm({ name: "", lastName: "", email: "", phone: "", password: "", role: "b2c" });
    } catch (err) {
      console.error("Error creando usuario:", err);
      const fieldErrors = err?.response?.data?.data;
      if (fieldErrors && typeof fieldErrors === "object") {
        const details = Object.entries(fieldErrors)
          .map(([field, msgs]) => `${field}: ${Array.isArray(msgs) ? msgs.join(", ") : msgs}`)
          .join(" | ");
        setError(details);
      } else {
        setError(err?.message || "No se pudo crear el usuario. Verifica los datos.");
      }
    } finally {
      setCreating(false);
    }
  };

  return (
    <section className="mx-auto max-w-6xl space-y-6 px-6 py-8">
      <div className="flex items-end justify-between gap-6">
        <header className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
            Administración
          </p>
          <h1 className="text-3xl font-bold text-gray-900">Usuarios</h1>
        </header>
        <div className="flex items-center gap-3">
          <SearchBar
            query={query}
            onQueryChange={setQuery}
            onSearch={() => {}}
            placeholder="Buscar…"
            buttonText="Buscar"
          />
          <Button variant="primary" onClick={handleCreateUser}>
            Nuevo usuario
          </Button>
        </div>
      </div>

      {loading ? (
        <p className="text-sm text-gray-500">Cargando usuarios...</p>
      ) : (
        <Table
          data={filtered}
          columns={COLUMNS}
          keyField="id"
          emptyMessage="No hay usuarios."
          itemsPerPage={10}
        />
      )}

      {/* Modal de creación de usuario */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-xl">
            <h2 className="mb-4 text-xl font-bold text-gray-900">Nuevo Usuario</h2>
            {error && (
              <p className="mb-4 rounded border border-red-300 bg-red-50 px-3 py-2 text-sm text-red-700">
                {error}
              </p>
            )}
            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
              <div className="grid grid-cols-2 gap-3">
                <FormField label="Nombre" name="name">
                  <Input
                    value={form.name}
                    changeValue={(v) => setForm({ ...form, name: v })}
                    required
                  />
                </FormField>
                <FormField label="Apellido" name="lastName">
                  <Input
                    value={form.lastName}
                    changeValue={(v) => setForm({ ...form, lastName: v })}
                    required
                  />
                </FormField>
              </div>
              <FormField label="Email" name="email">
                <Input
                  type="email"
                  value={form.email}
                  changeValue={(v) => setForm({ ...form, email: v })}
                  required
                />
              </FormField>
              <FormField label="Teléfono" name="phone">
                <Input
                  type="tel"
                  value={form.phone}
                  changeValue={(v) => setForm({ ...form, phone: v })}
                  required
                />
              </FormField>
              <FormField label="Contraseña" name="password">
                <Input
                  type="password"
                  value={form.password}
                  changeValue={(v) => setForm({ ...form, password: v })}
                  required
                />
              </FormField>
              <FormField label="Rol" name="role">
                <select
                  value={form.role}
                  onChange={(e) => setForm({ ...form, role: e.target.value })}
                  className="w-full rounded border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500"
                >
                  <option value="b2c">Cliente (B2C)</option>
                  <option value="b2b">Empresa (B2B)</option>
                  <option value="admin">Administrador</option>
                </select>
              </FormField>
              <div className="flex justify-end gap-2 pt-2">
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => setShowModal(false)}
                >
                  Cancelar
                </Button>
                <Button type="submit" variant="primary" disabled={creating}>
                  {creating ? "Creando..." : "Crear"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
