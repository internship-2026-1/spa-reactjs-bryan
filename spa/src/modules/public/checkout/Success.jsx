import { Link } from "react-router-dom";
import { Button, Text } from "lib-components-react";

/** Página de confirmación de pago exitoso. */
export default function CheckoutSuccess() {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center gap-6 px-6 py-20 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="20 6 9 17 4 12" />
        </svg>
      </div>
      <Text variant="HeadlineLarge">¡Pedido confirmado!</Text>
      <p className="text-sm text-gray-500">
        Tu pedido ha sido procesado correctamente. Recibirás un correo con los detalles del envío.
      </p>
      <Link to="/">
        <Button variant="primary">Seguir comprando</Button>
      </Link>
    </div>
  );
}
