import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Table, SearchBar, Button, FormField, Input, Select } from "lib-components-react";
import {
  selectProducts,
  selectProductsLoading,
  selectProductsError,
  fetchProducts,
  updateProductApi,
} from "../../../store/slices/productsSlice";
import { selectCategories } from "../../../store/slices/categoriesSlice";

/** Página de administración de productos. */
export default function Products() {
  const dispatch = useDispatch();
  const products = useSelector(selectProducts);
  const loading = useSelector(selectProductsLoading);
  const error = useSelector(selectProductsError);
  const categories = useSelector(selectCategories);
  const [query, setQuery] = useState("");
  const [editProduct, setEditProduct] = useState(null);
  const [editForm, setEditForm] = useState({});

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const filtered = products.filter((p) => {
    const q = query.toLowerCase();
    return (
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.statusLabel.toLowerCase().includes(q)
    );
  });

  const handleEdit = (product) => {
    setEditProduct(product);
    setEditForm({
      catalog: product.catalogId ?? "",
      price: product.price,
      stock: product.stock,
      status: product.status,
    });
  };

  const handleSave = async () => {
    await dispatch(updateProductApi({ id: editProduct.id, ...editForm }));
    setEditProduct(null);
  };

  const columns = [
    { key: "id", header: "ID" },
    { key: "name", header: "Nombre" },
    { key: "category", header: "Categoría" },
    {
      key: "price",
      header: "Precio",
      render: (row) => `$${row.price.toFixed(2)}`,
    },
    { key: "stock", header: "Stock" },
    { key: "statusLabel", header: "Estado" },
    {
      key: "actions",
      header: "Acciones",
      render: (row) => (
        <Button
          variant="secondary"
          size="sm"
          onClick={() => handleEdit(row)}
        >
          Editar
        </Button>
      ),
    },
  ];

  if (loading) {
    return (
      <section className="mx-auto max-w-6xl px-6 py-8">
        <p className="text-sm text-gray-500">Cargando productos…</p>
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
          <h1 className="text-3xl font-bold text-gray-900">Productos</h1>
        </header>
        <SearchBar
          query={query}
          onQueryChange={setQuery}
          onSearch={() => {}}
          placeholder="Buscar…"
          buttonText="Buscar"
        />
      </div>

      {error && (
        <p className="rounded border border-red-300 bg-red-50 px-3 py-2 text-sm text-red-700">
          Error al cargar productos: {error}
        </p>
      )}

      <Table
        data={filtered}
        columns={columns}
        keyField="id"
        emptyMessage="No hay productos."
        itemsPerPage={10}
      />

      {editProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-xl">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">Editar: {editProduct.name}</h2>
              <button onClick={() => setEditProduct(null)} className="text-gray-400 hover:text-gray-600">&times;</button>
            </div>

            <div className="space-y-4">
              <FormField label="Categoría" name="catalog">
                <Select
                  value={editForm.catalog}
                  onChange={(e) => setEditForm({ ...editForm, catalog: e.target.value })}
                >
                  <option value="">Sin catálogo</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </Select>
              </FormField>

              <FormField label="Precio ($)" name="price">
                <Input
                  type="number"
                  step="0.01"
                  value={editForm.price}
                  onChange={(e) => setEditForm({ ...editForm, price: parseFloat(e.target.value) || 0 })}
                />
              </FormField>

              <FormField label="Stock" name="stock">
                <Input
                  type="number"
                  value={editForm.stock}
                  onChange={(e) => setEditForm({ ...editForm, stock: parseInt(e.target.value) || 0 })}
                />
              </FormField>

              <FormField label="Estado" name="status">
                <Select
                  value={editForm.status}
                  onChange={(e) => setEditForm({ ...editForm, status: e.target.value })}
                >
                  <option value="active">Activo</option>
                  <option value="inactive">Inactivo</option>
                  <option value="out_of_stock">Agotado</option>
                </Select>
              </FormField>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <Button variant="secondary" onClick={() => setEditProduct(null)}>CANCELAR</Button>
              <Button variant="primary" onClick={handleSave}>GUARDAR</Button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
