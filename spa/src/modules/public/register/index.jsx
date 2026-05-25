import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { FormField, Input, Button } from "lib-components-react";
import { Footer } from "../../../components/layout/Footer";
import { apiService } from "../../../services";

/** Página de registro de cuenta. */
export default function Register() {
  const navigate = useNavigate();
  const [apiError, setApiError] = useState(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (data) => {
    setApiError(null);
    try {
      await apiService.post("/user/api/v1/register/", {
        username: data.email.split("@")[0], // Usar parte del email como username
        email: data.email,
        password: data.password,
        first_name: data.name,
        last_name: data.lastName,
        phone: data.phone,
        role: "b2c",
      });
      navigate("/login");
    } catch (err) {
      setApiError("No se pudo registrar. Verifica los datos e intenta de nuevo.");
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-gray-50">
      {/* Mini header */}
      <header className="border-b border-gray-200 bg-white px-6 py-3">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between">
          <Link to="/" className="text-lg font-extrabold tracking-tight text-gray-900">
            TECHSPEC
          </Link>
          <Link to="/" className="text-sm text-blue-600 hover:underline">
            &larr; Volver al inicio
          </Link>
        </div>
      </header>

      {/* Card centrada */}
      <main className="flex flex-1 items-center justify-center px-6 py-16">
        <div className="flex w-full max-w-3xl overflow-hidden bg-white shadow-lg">
          {/* Panel izquierdo decorativo */}
          <aside
            className="relative hidden w-[280px] shrink-0 overflow-hidden p-8 lg:flex lg:flex-col lg:justify-center"
            style={{
              background:
                "linear-gradient(135deg, #0d1117 0%, #161b22 60%, #1a1a2e 100%)",
            }}
          >
            <div className="relative z-10 text-white">
              <h2 className="mb-3 text-2xl font-bold leading-tight">
                Potencia tu
                <br />
                ingeniería.
              </h2>
              <p className="mb-6 text-xs text-gray-300">
                Únete a la comunidad de élite para entusiastas del hardware y
                profesionales del rendimiento técnico.
              </p>

              <div className="flex flex-col gap-3">
                <div className="rounded-lg border border-white/10 bg-white/5 p-3">
                  <p className="text-xs font-semibold">Configuraciones de Vanguardia</p>
                  <p className="text-[11px] text-gray-400">
                    Acceso a las especificaciones más recientes.
                  </p>
                </div>
                <div className="rounded-lg border border-white/10 bg-white/5 p-3">
                  <p className="text-xs font-semibold">Optimización Extrema</p>
                  <p className="text-[11px] text-gray-400">
                    Herramientas de análisis para benchmarking.
                  </p>
                </div>
              </div>
            </div>
          </aside>

          {/* Formulario */}
          <div className="flex flex-1 flex-col justify-center px-8 py-10">
            <h1 className="mb-1 text-xl font-bold text-gray-900">Crear cuenta</h1>
            <p className="mb-6 text-sm text-gray-500">
              Ingresa tus datos para comenzar tu experiencia técnica.
            </p>

            <form
              onSubmit={handleSubmit(onSubmit)}
              className="flex flex-col gap-4"
              noValidate
            >
              {apiError && (
                <p className="rounded border border-red-300 bg-red-50 px-3 py-2 text-sm text-red-700">
                  {apiError}
                </p>
              )}

              <div className="grid grid-cols-2 gap-3">
                <FormField label="Nombre" name="name" error={errors.name?.message ?? null}>
                  <Input
                    type="text"
                    placeholder="Ej. Juan"
                    error={errors.name?.message ?? null}
                    {...register("name", {
                      required: "El nombre es obligatorio",
                    })}
                  />
                </FormField>
                <FormField label="Apellido" name="lastName" error={errors.lastName?.message ?? null}>
                  <Input
                    type="text"
                    placeholder="Ej. Pérez"
                    error={errors.lastName?.message ?? null}
                    {...register("lastName", {
                      required: "El apellido es obligatorio",
                    })}
                  />
                </FormField>
              </div>

              <FormField label="Teléfono" name="phone" error={errors.phone?.message ?? null}>
                <Input
                  type="tel"
                  placeholder="Ej. +52 55 1234 5678"
                  error={errors.phone?.message ?? null}
                  {...register("phone", {
                    required: "El teléfono es obligatorio",
                    pattern: {
                      value: /^\+?[0-9\s\-()]+$/,
                      message: "Ingresa un teléfono válido",
                    },
                  })}
                />
              </FormField>

              <FormField
                label="Correo Electrónico"
                name="email"
                error={errors.email?.message ?? null}
              >
                <Input
                  type="email"
                  placeholder="usuario@techspec.com"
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
                <FormField
                  label="Contraseña"
                  name="password"
                  error={errors.password?.message ?? null}
                >
                  <Input
                    type="password"
                    placeholder="••••••••"
                    error={errors.password?.message ?? null}
                    {...register("password", {
                      required: "La contraseña es obligatoria",
                      minLength: {
                        value: 8,
                        message: "Mínimo 8 caracteres",
                      },
                      pattern: {
                        value: /\d/,
                        message: "Debe incluir al menos un número",
                      },
                    })}
                  />
                </FormField>
                <p className="mt-1 text-xs text-gray-400">
                  Mínimo 8 caracteres, incluyendo un número.
                </p>
              </div>

              <label className="flex items-start gap-2 text-sm text-gray-600">
                <input
                  type="checkbox"
                  className="mt-1 h-4 w-4 rounded border-gray-300"
                  {...register("terms", {
                    required: "Debes aceptar los términos",
                  })}
                />
                <span>
                  Acepto los{" "}
                  <Link to="/terms" className="text-blue-600 hover:underline">
                    Términos de Servicio
                  </Link>{" "}
                  y la{" "}
                  <Link to="/privacy" className="text-blue-600 hover:underline">
                    Política de Privacidad
                  </Link>{" "}
                  de TECHSPEC.
                </span>
              </label>
              {errors.terms && (
                <p className="text-xs text-red-500">{errors.terms.message}</p>
              )}

              <Button
                type="submit"
                variant="primary"
                size="full"
                iconName="Arrow"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Registrando..." : "Registrar Cuenta"}
              </Button>
            </form>

            <p className="mt-6 text-center text-sm text-gray-500">
              ¿Ya tienes una cuenta?{" "}
              <Link to="/login" className="text-blue-600 hover:underline">
                Inicia sesión aquí
              </Link>
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
