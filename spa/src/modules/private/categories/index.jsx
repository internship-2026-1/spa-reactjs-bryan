import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Table, Button, SearchBar, FormField, Input } from "lib-components-react";
import {
  selectCategories,
  selectCategoriesLoading,
  selectCategoriesError,
  fetchCategories,
  createCategory,
} from "../../../store/slices/categoriesSlice";

/** Página de administración de categorías. */
export default function Categories() {
  const dispatch = useDispatch();
  const categories = useSelector(selectCategories);
  const loading = useSelector(selectCategoriesLoading);
  const error = useSelector(selectCategoriesError);
  const [query, setQuery] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: "", description: "" });

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  const handleCreate = async (e) => {
    e.preventDefault();
    await dispatch(createCategory(form));
    setForm({ name: "", description: "" });
    setShowForm(false);
  };

  const filtered = categories.filter((c) => {
    const q = query.toLowerCase();
    return (
      c.name.toLowerCase().includes(q) ||
      (c.description && c.description.toLowerCase().includes(q)) ||
      (c.status && c.status.toLowerCase().includes(q))
    );
  });

  const handleEdit = (category) => {
    // TODO: Implementar modal de edición con lib-components-react
    console.log("Editar categoría:", category);
  };

  const handleDelete = (category) => {
    // TODO: Implementar modal de confirmación de eliminación con lib-components-react
    console.log("Eliminar categoría:", category);
  };

  const columns = [
    { key: "id", header: "ID" },
    { key: "name", header: "Nombre" },
    { key: "description", header: "Descripción" },
    { key: "status", header: "Estado" },
    {
      key: "actions",
      header: "Acciones",
      render: (row) => (
        <div className="flex gap-2">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => handleEdit(row)}
          >
            Editar
          </Button>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => handleDelete(row)}
          >
            Eliminar
          </Button>
        </div>
      ),
    },
  ];

  if (loading) {
    return (
      <section className="mx-auto max-w-6xl px-6 py-8">
        <p className="text-sm text-gray-500">Cargando categorías…</p>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-6xl space-y-6 px-6 py-8">
      <div className="flex items-end justify-between gap-6">
        <header className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
            Administración
          </p>
          <h1 className="text-3xl font-bold text-gray-900">Categorías</h1>
        </header>
        <div className="flex items-center gap-3">
          <SearchBar
            query={query}
            onQueryChange={setQuery}
            onSearch={() => {}}
            placeholder="Buscar…"
            buttonText="Buscar"
          />
          <Button variant="primary" onClick={() => setShowForm((v) => !v)}>
            Nueva categoría
          </Button>
        </div>
      </div>

      {error && (
        <p className="rounded border border-red-300 bg-red-50 px-3 py-2 text-sm text-red-700">
          Error al cargar categorías: {error}
        </p>
      )}

      {showForm && (
        <form onSubmit={handleCreate} className="flex items-end gap-4 rounded border border-gray-200 bg-gray-50 p-4">
          <FormField label="Nombre" name="name">
            <Input
              type="text"
              placeholder="Ej. Electrónica"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
          </FormField>
          <FormField label="Descripción" name="description">
            <Input
              type="text"
              placeholder="Opcional"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
          </FormField>
          <Button type="submit" variant="primary">Guardar</Button>
          <Button type="button" variant="secondary" onClick={() => setShowForm(false)}>Cancelar</Button>
        </form>
      )}

      <Table
        data={filtered}
        columns={columns}
        keyField="id"
        emptyMessage="No hay categorías."
        itemsPerPage={10}
      />
    </section>
  );
}
