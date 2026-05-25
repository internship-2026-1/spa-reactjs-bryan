import { useState } from "react";
import { useSelector } from "react-redux";
import { Table, SearchBar } from "lib-components-react";
import { selectAllOrders } from "../../../store/slices/ordersSlice";

const STATUS_COLORS = {
  "Pendiente": { background: "#f3f4f6", color: "#6b7280" },
  "Confirmado": { background: "#ccfbf1", color: "#0f766e" },
  "Procesando": { background: "#fef3c7", color: "#b45309" },
  "En tránsito": { background: "#dbeafe", color: "#1d4ed8" },
  "Entregado": { background: "#dcfce7", color: "#15803d" },
  "Cancelado": { background: "#fee2e2", color: "#dc2626" },
};

/** Componente para mostrar el estado del pedido con color. */
function StatusBadge({ status }) {
  const style = STATUS_COLORS[status] ?? STATUS_COLORS["Pendiente"];
  return (
    <span
      style={{
        ...style,
        padding: "3px 9px",
        borderRadius: "99px",
        fontSize: "12px",
        fontWeight: 600,
        display: "inline-block",
      }}
    >
      {status}
    </span>
  );
}

const COLUMNS = [
  { key: "id", header: "# Pedido" },
  { key: "date", header: "Fecha" },
  { key: "items", header: "Ítems" },
  {
    key: "total",
    header: "Total",
    render: (row) => `$${row.total.toFixed(2)}`,
  },
  {
    key: "status",
    header: "Estado",
    render: (row) => <StatusBadge status={row.status} />,
  },
];

/** Página de pedidos del usuario. */
export default function Orders() {
  const orders = useSelector(selectAllOrders);
  const [query, setQuery] = useState("");

  const filtered = orders.filter((o) => {
    const q = query.toLowerCase();
    return o.id.toLowerCase().includes(q) || o.status.toLowerCase().includes(q);
  });

  return (
    <section className="mx-auto max-w-6xl space-y-6 px-6 py-8">
      <div className="flex items-end justify-between gap-6">
        <header className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
            Mi cuenta
          </p>
          <h1 className="text-3xl font-bold text-gray-900">Mis pedidos</h1>
        </header>
        <SearchBar
          query={query}
          onQueryChange={setQuery}
          onSearch={() => {}}
          placeholder="Buscar…"
          buttonText="Buscar"
        />
      </div>

      <Table
        data={filtered}
        columns={COLUMNS}
        keyField="id"
        emptyMessage={query ? "No se encontraron pedidos." : "Aún no tienes pedidos."}
        itemsPerPage={10}
      />
    </section>
  );
}
