import { useState } from "react";
import { Button } from "lib-components-react";
import { apiService } from "../../../services";

const SYNC_ENDPOINT = "/core/api/v1/integrate/products/";

/** Página de integración con backend. */
export default function Integration() {
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [message, setMessage] = useState("");

  const handleSync = async () => {
    setStatus("loading");
    setMessage("");
    try {
      const response = await apiService.post(SYNC_ENDPOINT, {});
      setStatus("success");
      setMessage(response.message ?? "Integración completada correctamente.");
    } catch (err) {
      setStatus("error");
      setMessage(err?.message ?? "No se pudo conectar con el servidor.");
    }
  };

  return (
    <section className="mx-auto max-w-6xl space-y-6 px-6 py-8">
      <header className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
          Administración
        </p>
        <h1 className="text-3xl font-bold text-gray-900">Integración</h1>
      </header>

      <div className="rounded-lg border border-gray-200 bg-white p-8">
        <div className="mb-8">
          <h2 className="mb-3 text-xl font-bold text-gray-900">
            Sincronización de productos
          </h2>
          <p className="mb-4 text-sm text-gray-600">
            Ejecuta la sincronización de productos contra el backend. El proceso importa o actualiza el catálogo
            completo de productos desde la fuente de datos configurada.
          </p>
          <div className="rounded bg-gray-50 p-3">
            <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-gray-500">
              Endpoint
            </p>
            <code className="text-sm text-gray-900">{SYNC_ENDPOINT}</code>
          </div>
        </div>

        <div className="mb-6">
          <Button
            variant="primary"
            iconName="Bolt"
            onClick={handleSync}
            disabled={status === "loading"}
          >
            {status === "loading" ? "Sincronizando..." : "Ejecutar sincronización"}
          </Button>
        </div>

        {status !== "idle" && (
          <div
            className={`rounded-lg border p-4 ${
              status === "success"
                ? "border-green-200 bg-green-50"
                : status === "error"
                  ? "border-red-200 bg-red-50"
                  : "border-blue-200 bg-blue-50"
            }`}
          >
            <div className="flex items-center gap-3">
              {status === "loading" && (
                <div className="h-4 w-4 animate-spin rounded-full border-2 border-blue-400 border-t-blue-600" />
              )}
              <p
                className={`text-sm ${
                  status === "success"
                    ? "text-green-700"
                    : status === "error"
                      ? "text-red-700"
                      : "text-blue-700"
                }`}
              >
                {status === "loading" ? "Conectando con el servidor…" : message}
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
