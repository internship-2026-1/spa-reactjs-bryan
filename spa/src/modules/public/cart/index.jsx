import { useSelector, useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { Button, Text, InfoCard, Sumador } from "lib-components-react";
import {
  selectCartItems,
  selectCartSubtotal,
  updateQuantity,
  removeItem,
} from "../../../store/slices/cartSlice";

const TAX_RATE = 0.16;

function formatCurrency(amount) {
  return `$${amount.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`;
}

function TrashIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="3 6 5 6 21 6" />
      <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6" />
      <path d="M10 11v6M14 11v6" />
      <path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2" />
    </svg>
  );
}

function GridIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </svg>
  );
}

function TruckIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="1" y="3" width="15" height="13" rx="1" />
      <path d="M16 8h4l3 3v5h-7V8z" />
      <circle cx="5.5" cy="18.5" r="2.5" />
      <circle cx="18.5" cy="18.5" r="2.5" />
    </svg>
  );
}

function CardPayIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="1" y="4" width="22" height="16" rx="2" />
      <line x1="1" y1="10" x2="23" y2="10" />
    </svg>
  );
}

function BankIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="3" y1="22" x2="21" y2="22" />
      <line x1="6" y1="18" x2="6" y2="11" />
      <line x1="10" y1="18" x2="10" y2="11" />
      <line x1="14" y1="18" x2="14" y2="11" />
      <line x1="18" y1="18" x2="18" y2="11" />
      <polygon points="12 2 20 7 4 7" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  );
}

/** Página del carrito de compras. */
export default function Cart() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const items = useSelector(selectCartItems);
  const subtotal = useSelector(selectCartSubtotal);
  const tax = subtotal * TAX_RATE;
  const total = subtotal + tax;

  return (
    <div className="mx-auto max-w-[1200px] px-6 py-10">
      <Text variant="HeadlineLarge">Tu Carrito de Compra</Text>

      <div className="mt-8 flex flex-col gap-6 lg:flex-row lg:items-start">
        {/* Columna izquierda */}
        <div className="flex flex-1 flex-col gap-4">
          {items.length === 0 && (
            <div className="flex flex-col items-center gap-3 rounded-xl border border-gray-200 bg-white py-16 text-gray-400">
              <GridIcon />
              <Text variant="BodyLarge">Tu carrito está vacío.</Text>
              <Link to="/" className="text-sm font-semibold text-blue-600 hover:underline">
                Ir al catálogo
              </Link>
            </div>
          )}

          {items.map((item) => (
            <div key={item.id} className="flex items-center gap-4 rounded-xl border border-gray-200 bg-white p-4">
              {/* Imagen / placeholder */}
              <img
                className="h-16 w-16 rounded-lg object-cover"
                src={item.image || `https://placehold.co/64x64/1a1a2e/e0e0e0?text=${encodeURIComponent(item.sku ?? "")}`}
                alt={item.name}
              />

              {/* Info */}
              <div className="flex flex-1 flex-col gap-1">
                <span className="text-sm font-semibold text-gray-900">{item.name}</span>
                <span className="text-xs text-gray-400">{item.category}</span>
              </div>

              {/* Derecha: precio + sumador + eliminar */}
              <div className="flex flex-col items-end gap-2">
                <span className="text-base font-bold text-blue-600">{formatCurrency(item.price * item.quantity)}</span>
                <Sumador
                  value={item.quantity}
                  min={1}
                  max={99}
                  onChange={(q) => dispatch(updateQuantity({ id: item.id, quantity: q }))}
                />
                <button
                  className="flex items-center gap-1 text-xs text-red-500 hover:text-red-700"
                  onClick={() => dispatch(removeItem(item.id))}
                >
                  <TrashIcon />
                  Eliminar
                </button>
              </div>
            </div>
          ))}

          {/* CTA continuar comprando */}
          <div className="flex flex-col items-center gap-2 rounded-xl border border-dashed border-gray-200 bg-white py-8 text-gray-400">
            <GridIcon />
            <p className="text-sm text-gray-500">
              ¿Buscas algo más? Explora nuestros componentes certificados.
            </p>
            <Link to="/" className="text-sm font-semibold text-blue-600 hover:underline">
              Continuar Comprando
            </Link>
          </div>
        </div>

        {/* Columna derecha — resumen */}
        <div className="flex w-full flex-col gap-4 rounded-xl border border-gray-200 bg-white p-6 lg:w-80">
          <Text variant="HeadlineMedium">Resumen del Pedido</Text>

          <div className="flex flex-col gap-2 text-sm text-gray-600">
            <div className="flex justify-between">
              <span>Subtotal ({items.length} producto{items.length !== 1 ? "s" : ""})</span>
              <span className="font-medium text-gray-900">{formatCurrency(subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span>Envío estimado</span>
              <span className="font-semibold text-green-600">Gratis</span>
            </div>
            <div className="flex justify-between">
              <span>Impuestos (IVA 16%)</span>
              <span className="font-medium text-gray-900">{formatCurrency(tax)}</span>
            </div>
          </div>

          <hr className="border-gray-200" />

          <div className="flex items-center justify-between">
            <Text variant="HeadlineMedium">Total</Text>
            <span className="text-xl font-extrabold text-blue-600">{formatCurrency(total)}</span>
          </div>

          <div className="flex flex-col gap-2">
            <Button variant="primary" size="full" onClick={() => navigate("/checkout")}>
              PROCEDER AL PAGO
            </Button>
            <Button variant="secondary" size="full">
              GUARDAR PARA DESPUÉS
            </Button>
          </div>

          <InfoCard
            icon={<TruckIcon />}
            title="Entrega Prioritaria"
            description="Recibe tus componentes en 24-48 horas hábiles con nuestra logística de precisión."
          />

          <div className="flex items-center justify-center gap-4 text-gray-400">
            <CardPayIcon />
            <BankIcon />
            <ShieldIcon />
          </div>
        </div>
      </div>
    </div>
  );
}
