/**
 * Datos mock para el dashboard en desarrollo local.
 */

export const mockProducts = [
  { id: 1, name: "Producto 1", category: "Electrónica", price: 99.99 },
  { id: 2, name: "Producto 2", category: "Ropa", price: 49.99 },
  { id: 3, name: "Producto 3", category: "Electrónica", price: 199.99 },
  { id: 4, name: "Producto 4", category: "Hogar", price: 79.99 },
  { id: 5, name: "Producto 5", category: "Deportes", price: 129.99 },
  { id: 6, name: "Producto 6", category: "Ropa", price: 59.99 },
  { id: 7, name: "Producto 7", category: "Electrónica", price: 249.99 },
  { id: 8, name: "Producto 8", category: "Hogar", price: 89.99 },
];

export const mockCategories = [
  { id: 1, name: "Electrónica" },
  { id: 2, name: "Ropa" },
  { id: 3, name: "Hogar" },
  { id: 4, name: "Deportes" },
  { id: 5, name: "Libros" },
];

export const mockOrders = [
  {
    id: "ORD-816",
    customer: "Empresa B2B",
    date: "2026-05-18",
    items: 3,
    total: 89.97,
    status: "Pendiente",
  },
  {
    id: "ORD-812",
    customer: "Empresa B2B",
    date: "2026-05-18",
    items: 5,
    total: 312.50,
    status: "Procesando",
  },
  {
    id: "ORD-808",
    customer: "Empresa B2B",
    date: "2026-05-17",
    items: 2,
    total: 563.99,
    status: "En tránsito",
  },
  {
    id: "ORD-806",
    customer: "Empresa B2B",
    date: "2026-05-14",
    items: 4,
    total: 134.00,
    status: "Entregado",
  },
  {
    id: "ORD-804",
    customer: "Empresa B2B",
    date: "2026-05-10",
    items: 1,
    total: 198.45,
    status: "Entregado",
  },
  {
    id: "ORD-802",
    customer: "Cliente Individual",
    date: "2026-05-09",
    items: 2,
    total: 75.50,
    status: "Entregado",
  },
  {
    id: "ORD-800",
    customer: "Cliente Individual",
    date: "2026-05-08",
    items: 3,
    total: 245.30,
    status: "Entregado",
  },
  {
    id: "ORD-798",
    customer: "Empresa B2B",
    date: "2026-05-07",
    items: 6,
    total: 450.00,
    status: "Cancelado",
  },
];

export const mockUsers = [
  { id: 1, email: "user1@example.com", role: "admin" },
  { id: 2, email: "user2@example.com", role: "user" },
  { id: 3, email: "user3@example.com", role: "user" },
  { id: 4, email: "user4@example.com", role: "user" },
  { id: 5, email: "user5@example.com", role: "user" },
  { id: 6, email: "user6@example.com", role: "user" },
  { id: 7, email: "user7@example.com", role: "user" },
];
