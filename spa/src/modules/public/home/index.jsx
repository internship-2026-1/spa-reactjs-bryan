import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Button, Text } from "lib-components-react";
import { selectActiveCategory, setActiveCategory } from "../../../store/slices/homeSlice";
import { selectProducts, selectProductsLoading, fetchProducts } from "../../../store/slices/productsSlice";
import { selectCategories, fetchCategories } from "../../../store/slices/categoriesSlice";
import { addItem } from "../../../store/slices/cartSlice";

/** Página pública de inicio. */
export default function Home() {
  const dispatch = useDispatch();
  const activeCategory = useSelector(selectActiveCategory);
  const products = useSelector(selectProducts);
  const loading = useSelector(selectProductsLoading);
  const backendCategories = useSelector(selectCategories);

  useEffect(() => {
    dispatch(fetchProducts());
    dispatch(fetchCategories());
  }, [dispatch]);

  const categoryNames = ["Todos", ...backendCategories.map((c) => c.name)];

  const filtered = activeCategory === "Todos"
    ? products
    : products.filter((p) => p.category === activeCategory);

  return (
    <div className="mx-auto flex max-w-[1200px] flex-col gap-10 px-6 py-8">
      {/* Hero */}
      <section className="flex items-center gap-8 rounded-2xl bg-gray-200 p-10">
        <div className="flex flex-1 flex-col gap-4">
          <span className="w-fit rounded bg-blue-600 px-3 py-1 text-xs font-bold uppercase text-white">
            NOVEDAD
          </span>
          <Text variant="DisplayLarge">Ingeniería al Límite.</Text>
          <Text variant="BodyLarge">
            Presentamos la nueva serie de procesadores y GPUs optimizados para
            estaciones de trabajo de alto rendimiento.
          </Text>
          <Button variant="primary">
            Explorar Catálogo
          </Button>
        </div>
        <div className="hidden md:block">
          <img
            className="rounded-xl"
            src="https://placehold.co/420x260/1a1a2e/60a5fa?text=Hardware"
            alt="Hardware de alto rendimiento"
          />
        </div>
      </section>

      {/* Filtros */}
      <section className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {categoryNames.map((cat) => (
            <Button
              key={cat}
              variant={activeCategory === cat ? "primary" : "secondary"}
              size="sm"
              onClick={() => dispatch(setActiveCategory(cat))}
            >
              {cat}
            </Button>
          ))}
        </div>
        <span className="text-sm text-gray-500">
          Ordenar por: <strong className="text-gray-900">Más recientes</strong>
        </span>
      </section>

      {/* Productos */}
      {loading && (
        <p className="text-sm text-gray-500">Cargando productos…</p>
      )}
      <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {filtered.map((product) => (
          <article
            key={product.id}
            className="flex flex-col rounded-xl border border-gray-200 bg-white"
          >
            {/* Imagen */}
            <div className="relative">
              <img
                src={product.image || `https://placehold.co/300x176/1a1a2e/e0e0e0?text=${encodeURIComponent(product.name)}`}
                alt={product.name}
                className="h-44 w-full rounded-t-xl object-cover"
              />
              {product.status === "out_of_stock" && (
                <span className="absolute left-3 top-3 rounded px-2 py-0.5 text-xs font-bold text-white bg-red-500">
                  AGOTADO
                </span>
              )}
            </div>

            {/* Contenido */}
            <div className="flex flex-1 flex-col gap-3 p-4">
              <span className="text-xs font-bold uppercase tracking-wide text-blue-600">
                {product.category}
              </span>
              <span className="text-base font-bold text-gray-900">
                {product.name}
              </span>

              {/* Footer */}
              <div className="mt-auto flex items-center justify-between pt-3">
                <span className="text-lg font-bold text-gray-900">${product.price.toFixed(2)}</span>
                <Button
                  variant="primary"
                  size="sm"
                  iconName="Cart"
                  onClick={() => dispatch(addItem(product))}
                />
              </div>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
