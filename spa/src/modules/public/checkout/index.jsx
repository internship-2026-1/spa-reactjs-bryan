import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { Button, Text, FormField, Input, RadioButton } from "lib-components-react";
import {
  selectStep,
  selectShipping,
  nextStep,
  prevStep,
  updateShipping,
  updatePayment,
  resetCheckout,
} from "../../../store/slices/checkoutSlice";
import {
  selectCartItems,
  selectCartSubtotal,
  selectCartCount,
  clearCart,
} from "../../../store/slices/cartSlice";
import { createOrder, confirmOrder, selectNextOrderId } from "../../../store/slices/ordersSlice";
import { apiService } from "../../../services";
import { useAuth } from "../../../context/AuthContext";

const SHIPPING_OPTIONS = {
  express: { label: "Envío Express", description: "1-2 días hábiles", cost: 15 },
  standard: { label: "Estándar", description: "3-5 días hábiles", cost: 0 },
};

function formatCurrency(amount) {
  return `$${amount.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`;
}

/* ── Step indicator ── */
function StepIndicator({ step }) {
  const steps = ["Envío", "Pago"];
  return (
    <div className="mx-auto mb-10 flex max-w-xs items-center justify-center gap-0">
      {steps.map((label, i) => {
        const num = i + 1;
        const done = step > num;
        const active = step === num;
        return (
          <div key={num} className="flex items-center gap-2">
            <div className="flex flex-col items-center gap-1">
              <div className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold ${
                active ? "bg-blue-600 text-white" : done ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-500"
              }`}>
                {done ? "✓" : num}
              </div>
              <span className={`text-xs ${active ? "font-semibold text-gray-900" : "text-gray-400"}`}>
                {label}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div className="mb-4 mx-3 h-px w-16 bg-gray-200" />
            )}
          </div>
        );
      })}
    </div>
  );
}

/* ── Order summary (right panel) ── */
function OrderSummary() {
  const items = useSelector(selectCartItems);
  const subtotal = useSelector(selectCartSubtotal);
  const { method } = useSelector(selectShipping);
  const shippingCost = SHIPPING_OPTIONS[method]?.cost ?? 0;
  const tax = subtotal * 0.16;
  const total = subtotal + shippingCost + tax;

  return (
    <aside className="flex w-full flex-col gap-4 rounded-xl border border-gray-200 bg-white p-6 lg:w-80">
      <Text variant="HeadlineMedium">Resumen de Orden</Text>

      <ul className="flex flex-col gap-3">
        {items.map((item) => (
          <li key={item.id} className="flex items-center gap-3">
            <div className="relative">
              <img
                src={item.image || `https://placehold.co/48x48/1a1a2e/e0e0e0?text=${encodeURIComponent(item.sku ?? "")}`}
                alt={item.name}
                className="h-12 w-12 rounded-lg object-cover"
              />
              <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-gray-500 text-[10px] font-bold text-white">
                {item.quantity}
              </span>
            </div>
            <span className="flex-1 text-sm font-medium text-gray-800">{item.name}</span>
            <span className="text-sm font-semibold text-gray-900">{formatCurrency(item.price * item.quantity)}</span>
          </li>
        ))}
      </ul>

      <div className="flex flex-col gap-2 border-t border-gray-100 pt-3 text-sm text-gray-600">
        <div className="flex justify-between">
          <span>Subtotal</span>
          <span className="font-medium text-gray-900">{formatCurrency(subtotal)}</span>
        </div>
        <div className="flex justify-between">
          <span>Envío</span>
          <span className={shippingCost === 0 ? "font-semibold text-green-600" : "font-medium text-gray-900"}>
            {shippingCost === 0 ? "Gratis" : formatCurrency(shippingCost)}
          </span>
        </div>
        <div className="flex justify-between">
          <span>Impuestos (IVA 16%)</span>
          <span className="font-medium text-gray-900">{formatCurrency(tax)}</span>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-gray-100 pt-3">
        <Text variant="HeadlineMedium">Total</Text>
        <span className="text-xl font-extrabold text-blue-600">{formatCurrency(total)}</span>
      </div>

      <div className="flex overflow-hidden rounded-lg border border-gray-200">
        <input
          type="text"
          placeholder="Código de descuento"
          className="flex-1 px-3 py-2 text-sm outline-none"
        />
        <button className="bg-gray-900 px-4 py-2 text-sm font-semibold text-white hover:bg-gray-700">
          Aplica
        </button>
      </div>

      <div className="flex items-center gap-2 text-xs text-gray-400">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="11" width="18" height="11" rx="2" />
          <path d="M7 11V7a5 5 0 0110 0v4" />
        </svg>
        <span>Pago seguro encriptado con tecnología SSL de 256 bits.</span>
      </div>
    </aside>
  );
}

/* ── Step 1: Shipping ── */
function ShippingStep() {
  const dispatch = useDispatch();
  const shipping = useSelector(selectShipping);

  return (
    <div className="flex flex-col gap-5">
      <Text variant="HeadlineMedium">Dirección de Envío</Text>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <FormField label="Nombre completo" name="fullName">
          <Input
            name="fullName"
            placeholder="Ej. Juan Pérez"
            changeValue={(v) => dispatch(updateShipping({ fullName: v }))}
          />
        </FormField>
        <FormField label="Correo electrónico" name="email">
          <Input
            name="email"
            type="email"
            placeholder="juan@techspec.com"
            changeValue={(v) => dispatch(updateShipping({ email: v }))}
          />
        </FormField>
      </div>

      <FormField label="Dirección de la calle" name="address">
        <Input
          name="address"
          placeholder="Av. Insurgentes Sur 123"
          changeValue={(v) => dispatch(updateShipping({ address: v }))}
        />
      </FormField>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <FormField label="Ciudad" name="city">
          <Input name="city" changeValue={(v) => dispatch(updateShipping({ city: v }))} />
        </FormField>
        <FormField label="Estado / Provincia" name="state">
          <Input name="state" changeValue={(v) => dispatch(updateShipping({ state: v }))} />
        </FormField>
        <FormField label="Código Postal" name="zip">
          <Input name="zip" changeValue={(v) => dispatch(updateShipping({ zip: v }))} />
        </FormField>
      </div>

      <p className="text-sm font-semibold text-gray-700">Método de Envío</p>
      <div className="flex flex-col gap-2">
        {Object.entries(SHIPPING_OPTIONS).map(([key, opt]) => (
          <label
            key={key}
            className={`flex cursor-pointer items-center justify-between rounded-lg border px-4 py-3 transition-colors ${
              shipping.method === key ? "border-blue-600 bg-blue-50" : "border-gray-200 bg-white"
            }`}
          >
            <div className="flex items-center gap-3">
              <RadioButton
                name="shippingMethod"
                value={key}
                checked={shipping.method === key}
                onChange={() => dispatch(updateShipping({ method: key }))}
              />
              <div className="flex flex-col">
                <span className="text-sm font-semibold text-gray-900">{opt.label}</span>
                <span className="text-xs text-gray-400">{opt.description}</span>
              </div>
            </div>
            <span className={`text-sm font-bold ${opt.cost === 0 ? "text-green-600" : "text-blue-600"}`}>
              {opt.cost === 0 ? "Gratis" : formatCurrency(opt.cost)}
            </span>
          </label>
        ))}
      </div>
    </div>
  );
}

/* ── Step 2: Payment ── */
function PaymentStep() {
  const dispatch = useDispatch();

  return (
    <div className="flex flex-col gap-5">
      <Text variant="HeadlineMedium">Datos de Pago</Text>

      <FormField label="Número de tarjeta" name="cardNumber">
        <Input
          name="cardNumber"
          placeholder="1234 5678 9012 3456"
          changeValue={(v) => dispatch(updatePayment({ cardNumber: v }))}
        />
      </FormField>

      <FormField label="Nombre en la tarjeta" name="cardName">
        <Input
          name="cardName"
          placeholder="Juan Pérez"
          changeValue={(v) => dispatch(updatePayment({ cardName: v }))}
        />
      </FormField>

      <div className="grid grid-cols-2 gap-4">
        <FormField label="Fecha de vencimiento" name="expiry">
          <Input
            name="expiry"
            placeholder="MM / AA"
            changeValue={(v) => dispatch(updatePayment({ expiry: v }))}
          />
        </FormField>
        <FormField label="CVV" name="cvv">
          <Input
            name="cvv"
            placeholder="•••"
            changeValue={(v) => dispatch(updatePayment({ cvv: v }))}
          />
        </FormField>
      </div>
    </div>
  );
}

/* ── Main checkout ── */
export default function Checkout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [paying, setPaying] = useState(false);
  const [payError, setPayError] = useState(null);

  const step = useSelector(selectStep);
  const shipping = useSelector(selectShipping);
  const items = useSelector(selectCartItems);
  const subtotal = useSelector(selectCartSubtotal);
  const cartCount = useSelector(selectCartCount);
  const nextOrderId = useSelector(selectNextOrderId);

  const shippingCost = SHIPPING_OPTIONS[shipping.method]?.cost ?? 0;
  const tax = subtotal * 0.16;
  const total = subtotal + shippingCost + tax;

  const handleNext = () => {
    dispatch(createOrder({
      customer: shipping.fullName || user?.name || user?.email || "Cliente",
      userId: user?.id ?? null,
      date: new Date().toISOString().split("T")[0],
      items: cartCount,
      total,
    }));
    dispatch(nextStep());
  };

  const handlePay = async () => {
    setPaying(true);
    setPayError(null);
    try {
      // 1. Crear orden en el backend
      const orderPayload = {
        items: items.map((i) => ({ product_sku: i.sku, quantity: i.quantity })),
      };
      const created = await apiService.post("/core/api/v1/orders/", orderPayload);

      // 2. Pagar la orden
      await apiService.post(`/core/api/v1/orders/${created.id}/pay/`, {});

      // 3. Actualizar Redux local y limpiar carrito
      dispatch(confirmOrder(`ORD-${String(nextOrderId).padStart(3, "0")}`));
      dispatch(clearCart());
      dispatch(resetCheckout());
      navigate("/checkout/success");
    } catch (err) {
      setPayError("No se pudo procesar el pago. Verifica el stock e intenta de nuevo.");
    } finally {
      setPaying(false);
    }
  };

  return (
    <div className="mx-auto max-w-[1200px] px-6 py-10">
      <StepIndicator step={step} />

      <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
        {/* Columna izquierda */}
        <div className="flex flex-1 flex-col gap-6 rounded-xl border border-gray-200 bg-white p-6">
          {step === 1 ? <ShippingStep /> : <PaymentStep />}

          {payError && (
            <p className="rounded border border-red-300 bg-red-50 px-3 py-2 text-sm text-red-700">
              {payError}
            </p>
          )}

          <div className="flex items-center justify-between border-t border-gray-100 pt-4">
            {step === 1 ? (
              <Link to="/cart" className="text-sm text-gray-500 hover:text-gray-900">
                ← Volver al carrito
              </Link>
            ) : (
              <button
                className="text-sm text-gray-500 hover:text-gray-900"
                onClick={() => dispatch(prevStep())}
              >
                ← Volver al envío
              </button>
            )}

            {step === 1 ? (
              <Button variant="primary" onClick={handleNext}>
                CONTINUAR AL PAGO
              </Button>
            ) : (
              <Button variant="primary" iconName="Lock" onClick={handlePay} disabled={paying}>
                {paying ? "PROCESANDO…" : "PAGAR"}
              </Button>
            )}
          </div>
        </div>

        <OrderSummary />
      </div>
    </div>
  );
}
