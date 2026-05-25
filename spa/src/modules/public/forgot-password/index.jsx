import { useState } from "react";
import { Link } from "react-router-dom";
import { FormField, Input, Button } from "lib-components-react";
import { Footer } from "../../../components/layout/Footer";
import { apiService } from "../../../services";

/** Página para solicitar restablecimiento de contraseña. */
export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await apiService.post(
        "/user/api/v1/auth/password-reset/",
        { email },
        { headers: { Authorization: null } },
      );
      setSuccess(true);
    } catch {
      setError("No se pudo enviar el correo. Intenta de nuevo.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen w-full flex-col">
      <div className="flex flex-1 items-center justify-center bg-gray-50 px-6 py-12">
        <div className="w-full max-w-sm">
          <h1 className="mb-2 text-2xl font-bold text-gray-900">
            ¿Olvidaste tu contraseña?
          </h1>
          <p className="mb-8 text-sm text-gray-500">
            Ingresa tu correo y te enviaremos un enlace para restablecerla.
          </p>

          {success ? (
            <div className="rounded border border-green-300 bg-green-50 px-4 py-3 text-sm text-green-700">
              <p className="font-medium">Correo enviado</p>
              <p className="mt-1">
                Si existe una cuenta con ese email, recibirás las instrucciones
                en breve.
              </p>
              <Link
                to="/login"
                className="mt-3 inline-block text-green-700 underline"
              >
                Volver al inicio de sesión
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              {error && (
                <p className="rounded border border-red-300 bg-red-50 px-3 py-2 text-sm text-red-700">
                  {error}
                </p>
              )}
              <FormField label="Correo Electrónico" name="email">
                <Input
                  type="email"
                  placeholder="nombre@coach.dev"
                  value={email}
                  changeValue={(v) => setEmail(v)}
                  required
                />
              </FormField>
              <Button
                type="submit"
                variant="primary"
                size="full"
                disabled={loading}
              >
                {loading ? "Enviando..." : "Enviar instrucciones"}
              </Button>
              <p className="text-center text-sm text-gray-500">
                <Link to="/login" className="text-blue-600 hover:underline">
                  Volver al inicio de sesión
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
