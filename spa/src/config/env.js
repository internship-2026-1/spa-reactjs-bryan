const REQUIRED_VARS = [
  "VITE_API_URL",
  "VITE_API_KEY",
  "VITE_API_ORIGIN",
  "VITE_APP_NAME",
];

/** Lee una variable de entorno requerida. Lanza error si no existe. */
function getEnvVar(key) {
  const value = import.meta.env[key];
  if (!value) {
    throw new Error(
      `[Config] Variable de entorno requerida no encontrada: "${key}"`,
    );
  }
  return value;
}

/** Verifica que todas las variables requeridas estén definidas. */
function validateEnv() {
  const missing = REQUIRED_VARS.filter((key) => !import.meta.env[key]);
  if (missing.length > 0) {
    throw new Error(
      `[Config] Faltan las siguientes variables de entorno:\n${missing.map((k) => `  - ${k}`).join("\n")}`,
    );
  }
}

export { getEnvVar, validateEnv, REQUIRED_VARS };
