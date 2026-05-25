import { validateEnv, getEnvVar } from "./env";

validateEnv();

const config = {
  api: {
    baseUrl: getEnvVar("VITE_API_URL"),
    apiKey: getEnvVar("VITE_API_KEY"),
    origin: getEnvVar("VITE_API_ORIGIN"),
    timeout: 10000,
  },
  app: {
    name: getEnvVar("VITE_APP_NAME"),
    namespace: "spa-frontend",
  },
};

export default config;
