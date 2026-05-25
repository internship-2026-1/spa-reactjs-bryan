import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { FormField, Input, Button } from "lib-components-react";
import { useAuth } from "../../../context/AuthContext";
import { Footer } from "../../../components/layout/Footer";
import { apiService } from "../../../services";
import { findMockSession } from "../../../mocks/sessions";

/** Página de inicio de sesión. */
export default function Login() {
  const { login } = useAuth();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm();
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    if (import.meta.env.DEV) {
      const mock = findMockSession(data.email, data.password);
      if (mock) {
        login(mock.user, mock.token);
        const redirectPath = mock.user.role === "admin" ? "/dashboard" : "/orders";
        navigate(redirectPath);
        return;
      }
    }

    try {
      const response = await apiService.post("/user/api/v1/auth/login/", {
        username: data.email.split("@")[0], // Usar mismo username que en registro
        password: data.password,
      });

      if (response.success && response.data?.access) {
        const { access, refresh } = response.data;
        const userRole = response.data.role || "cliente";
        login({ email: data.email, role: userRole }, access, refresh);
        const redirectPath = userRole === "admin" ? "/dashboard" : "/orders";
        navigate(redirectPath);
        return;
      }

      setError("root", {
        type: "server",
        message: response.message ?? "No se pudo iniciar sesión.",
      });
    } catch {
      setError("root", {
        type: "server",
        message: "Credenciales incorrectas o error de conexión.",
      });
    }
  };

  return (
    <div className="flex min-h-screen w-full flex-col">
      <div className="flex flex-1">
      {/* Panel izquierdo decorativo */}
      <aside
        className="relative hidden flex-1 overflow-hidden lg:flex"
        style={{
          background:
            "linear-gradient(135deg, #1e3a8a 0%, #1d4ed8 50%, #2563eb 100%)",
        }}
      >
        {/* Patrón decorativo */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 80%, rgba(255,255,255,0.3) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(255,255,255,0.2) 0%, transparent 50%)",
          }}
        />
        {/* Contenido del panel */}
        <div className="relative z-10 flex flex-1 flex-col justify-center p-12 text-white">
          <h2 className="mb-4 text-4xl font-bold leading-tight">
            Ingeniería para el<br />rendimiento extremo.
          </h2>
          <p className="max-w-md text-sm text-blue-100">
            Accede a tu panel de configuración técnica y gestiona tus
            componentes con precisión quirúrgica.
          </p>
        </div>
      </aside>

      {/* Panel derecho: formulario */}
      <main className="flex flex-1 items-center justify-center bg-gray-50 px-6 py-12">
        <div className="w-full max-w-sm">
          <h1 className="mb-2 text-2xl font-bold text-gray-900">
            Iniciar Sesión
          </h1>
          <p className="mb-8 text-sm text-gray-500">
            Introduce tus credenciales para acceder a tu cuenta profesional.
          </p>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col gap-4"
            noValidate
          >
            {errors.root?.message ? (
              <p
                className="rounded border border-red-300 bg-red-50 px-3 py-2 text-sm text-red-700"
                role="alert"
              >
                {errors.root.message}
              </p>
            ) : null}

            <FormField
              label="Correo Electrónico"
              name="email"
              error={errors.email?.message ?? null}
            >
              <Input
                type="email"
                placeholder="nombre@coach.dev"
                error={errors.email?.message ?? null}
                {...register("email", {
                  required: "El email es obligatorio",
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Ingresa un email válido",
                  },
                })}
              />
            </FormField>

            <div>
              <div className="mb-1 flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700">
                  Contraseña
                </span>
                <Link
                  to="/forgot-password"
                  className="text-xs text-blue-600 hover:underline"
                >
                  ¿Olvidaste tu contraseña?
                </Link>
              </div>
              <FormField name="password" error={errors.password?.message ?? null}>
                <Input
                  type="password"
                  placeholder="••••••••"
                  error={errors.password?.message ?? null}
                  {...register("password", {
                    required: "La contraseña es obligatoria",
                  })}
                />
              </FormField>
            </div>

            <label className="flex items-center gap-2 text-sm text-gray-600">
              <input
                type="checkbox"
                className="h-4 w-4 rounded border-gray-300"
                {...register("rememberMe")}
              />
              Mantener sesión iniciada
            </label>

            <Button
              type="submit"
              variant="primary"
              size="full"
              iconName="Arrow"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Entrando..." : "Entrar al Sistema"}
            </Button>
          </form>

          {/* Divider */}
          <div className="my-6 flex items-center gap-3">
            <div className="h-px flex-1 bg-gray-200" />
            <span className="text-xs uppercase tracking-wider text-gray-400">
              O continuar con
            </span>
            <div className="h-px flex-1 bg-gray-200" />
          </div>

          {/* Botones sociales */}
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              className="flex items-center justify-center gap-2 rounded border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
            >
              <span className="text-base">G</span>
              Google
            </button>
            <button
              type="button"
              className="flex items-center justify-center gap-2 rounded border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
            >
              <span className="text-base">⌘</span>
              SSH-Key
            </button>
          </div>

          <p className="mt-6 text-center text-sm text-gray-500">
            ¿No tienes una cuenta?{" "}
            <Link to="/register" className="text-blue-600 hover:underline">
              Solicitar acceso
            </Link>
          </p>
        </div>
      </main>
      </div>
      <Footer />
    </div>
  );
}
