import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { FormField, Input, Button } from "lib-components-react";
import { Footer } from "../../../components/layout/Footer";
import { apiService } from "../../../services";

/** Página para confirmar el restablecimiento de contraseña con token. */
export default function ResetPassword() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const tokenFromUrl = searchParams.get("token") || "";

  const [form, setForm] = useState({ token: tokenFromUrl, new_password: "", confirm_password: "" });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    if (form.new_password !== form.confirm_password) {
      setError("Las contraseñas no coinciden.");
      return;
    }

    setLoading(true);
    try {
      await apiService.post(
        "/user/api/v1/auth/password-reset/confirm/",
        { token: form.token, new_password: form.new_password },
        { headers: { Authorization: null } },
      );
      setSuccess(true);
      setTimeout(() => navigate("/login"), 3000);
    } catch (err) {
      const msg = err?.response?.data?.message || err?.message;
      setError(msg || "Token inválido o expirado. Solicita uno nuevo.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen w-full flex-col">
      <div className="flex flex-1 items-center justify-center bg-gray-50 px-6 py-12">
        <div className="w-full max-w-sm">
          <h1 className="mb-2 text-2xl font-bold text-gray-900">
            Nueva contraseña
          </h1>
          <p className="mb-8 text-sm text-gray-500">
            Ingresa el token recibido por correo y tu nueva contraseña.
          </p>

          {success ? (
            <div className="rounded border border-green-300 bg-green-50 px-4 py-3 text-sm text-green-700">
              <p className="font-medium">¡Contraseña actualizada!</p>
              <p className="mt-1">Serás redirigido al login en unos segundos...</p>
              <Link to="/login" className="mt-3 inline-block text-green-700 underline">
                Ir al inicio de sesión
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              {error && (
                <p className="rounded border border-red-300 bg-red-50 px-3 py-2 text-sm text-red-700">
                  {error}
                </p>
              )}
              <FormField label="Token" name="token">
                <Input
                  value={form.token}
                  changeValue={(v) => setForm({ ...form, token: v })}
                  placeholder="Token recibido por correo"
                  required
                />
              </FormField>
              <FormField label="Nueva contraseña" name="new_password">
                <Input
                  type="password"
                  value={form.new_password}
                  changeValue={(v) => setForm({ ...form, new_password: v })}
                  placeholder="••••••••"
                  required
                />
              </FormField>
              <FormField label="Confirmar contraseña" name="confirm_password">
                <Input
                  type="password"
                  value={form.confirm_password}
                  changeValue={(v) => setForm({ ...form, confirm_password: v })}
                  placeholder="••••••••"
                  required
                />
              </FormField>
              <Button
                type="submit"
                variant="primary"
                size="full"
                disabled={loading}
              >
                {loading ? "Guardando..." : "Actualizar contraseña"}
              </Button>
              <p className="text-center text-sm text-gray-500">
                <Link to="/forgot-password" className="text-blue-600 hover:underline">
                  Solicitar nuevo token
                </Link>
              </p>
            </form>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
}
