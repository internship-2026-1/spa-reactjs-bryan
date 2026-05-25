import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useAuth } from "../../../context/AuthContext";
import { selectProducts, fetchProducts } from "../../../store/slices/productsSlice";
import { selectCategories, fetchCategories } from "../../../store/slices/categoriesSlice";
import { selectAllOrders, fetchOrders } from "../../../store/slices/ordersSlice";
import { selectUsers } from "../../../store/slices/usersSlice";

const STATUS_COLORS = {
  pending:    "bg-yellow-100 text-yellow-800",
  paid:       "bg-green-100 text-green-800",
  synced:     "bg-blue-100 text-blue-800",
  failed:     "bg-red-100 text-red-800",
  Pendiente:  "bg-gray-100 text-gray-800",
  Confirmado: "bg-green-100 text-green-800",
};

export default function Dashboard() {
  const dispatch = useDispatch();
  const { user } = useAuth();

  const products   = useSelector(selectProducts);
  const categories = useSelector(selectCategories);
  const orders     = useSelector(selectAllOrders);
  const users      = useSelector(selectUsers);

  useEffect(() => {
    dispatch(fetchProducts());
    dispatch(fetchCategories());
    dispatch(fetchOrders());
  }, [dispatch]);

  const stats = [
    { label: "Productos",   value: products.length,   sub: "en catálogo",  path: "/productos", mod: "blue",   icon: "📦" },
    { label: "Categorías",  value: categories.length, sub: "registradas",  path: "/categorias",mod: "purple", icon: "🏷️" },
    { label: "Pedidos",     value: orders.length,     sub: "en total",     path: "/pedidos",   mod: "orange", icon: "📋" },
    { label: "Usuarios",    value: users.length,      sub: "registrados",  path: "/usuarios",  mod: "green",  icon: "👥" },
  ];

  const recentOrders = [...orders].slice(0, 5);

  const statBorders = {
    blue: "border-l-4 border-blue-500",
    purple: "border-l-4 border-purple-500",
    orange: "border-l-4 border-orange-500",
    green: "border-l-4 border-green-500",
  };

  return (
    <section className="mx-auto max-w-6xl space-y-8 px-6 py-8">
      {/* Header */}
      <div className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
          Panel principal
        </p>
        <h1 className="text-3xl font-bold text-gray-900">
          Bienvenido, {user?.name ?? user?.email}
        </h1>
        <p className="text-sm text-gray-600">
          Resumen general de la plataforma.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Link
            key={stat.path}
            to={stat.path}
            className={`rounded-lg border border-gray-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md ${statBorders[stat.mod]}`}
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-600">{stat.label}</p>
                <p className="mt-2 text-3xl font-bold text-gray-900">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs text-gray-500">{stat.sub}</p>
              </div>
              <span className="text-2xl">{stat.icon}</span>
            </div>
          </Link>
        ))}
      </div>

      {/* Recent Orders Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-900">Pedidos recientes</h2>
          <Link
            to="/pedidos"
            className="text-sm text-blue-600 hover:text-blue-700 font-medium"
          >
            Ver todos
          </Link>
        </div>

        <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white shadow-sm">
          <table className="w-full">
            <thead className="border-b border-gray-200 bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  # Pedido
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Cliente
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Fecha
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Total
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Estado
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {recentOrders.map((order) => (
                <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 text-sm font-medium text-gray-900 font-mono">
                    {String(order.id).slice(0, 8)}…
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600 font-mono">
                    {String(order.customer).slice(0, 8)}…
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {order.date}
                  </td>
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">
                    ${(parseFloat(order.total) || 0).toFixed(2)}
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <span
                      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${
                        STATUS_COLORS[order.status] || "bg-gray-100 text-gray-800"
                      }`}
                    >
                      {order.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
