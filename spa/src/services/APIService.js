import config from "../config";
import { storageService } from "./utils/storageService";

/** Servicio singleton para realizar peticiones HTTP a la API. */
class APIService {
  static instance;
  baseURL = config.api.baseUrl;
  timeout = config.api.timeout;

  /** Retorna la única instancia del servicio API. */
  static getInstance() {
    if (!APIService.instance) {
      APIService.instance = new APIService();
    }
    return APIService.instance;
  }

  /** Ejecuta una petición GET. */
  get(path, options) {
    return this.request(path, "GET", undefined, options);
  }

  /** Ejecuta una petición POST. */
  post(path, data, options) {
    return this.request(path, "POST", data, options);
  }

  /** Ejecuta una petición PUT. */
  put(path, data, options) {
    return this.request(path, "PUT", data, options);
  }

  /** Ejecuta una petición PATCH. */
  patch(path, data, options) {
    return this.request(path, "PATCH", data, options);
  }

  /** Ejecuta una petición DELETE. */
  delete(path, options) {
    return this.request(path, "DELETE", undefined, options);
  }

  /** Centraliza la ejecución de requests HTTP. */
  async request(path, method, data, options) {
    const controller = new AbortController();
    const timeoutId = window.setTimeout(
      () => controller.abort(),
      this.timeout,
    );

    try {
      const response = await fetch(this.buildURL(path), {
        ...options,
        method,
        headers: this.buildHeaders(data, options?.headers),
        body: this.buildBody(data),
        signal: controller.signal,
      });

      if (!response.ok) {
        const errorBody = await response.json().catch(() => ({}));
        throw {
          status: response.status,
          statusText: response.statusText,
          response: { data: errorBody },
          message: errorBody?.message || `[APIService] ${response.status} ${response.statusText}`,
        };
      }

      if (response.status === 204) {
        return undefined;
      }

      return response.json();
    } finally {
      window.clearTimeout(timeoutId);
    }
  }

  /** Construye la URL completa usando la base configurada. */
  buildURL(path) {
    return `${this.baseURL.replace(/\/$/, "")}/${path.replace(/^\//, "")}`;
  }

  /** Construye las cabeceras comunes de cada request. */
  buildHeaders(data, headers) {
    const result = new Headers(headers);
    const token = storageService.getToken();

    result.set("x-api-key", config.api.apiKey);
    result.set("X-Origin", config.api.origin);

    // Solo agregar Authorization si no está ya en los headers (para permitir omitirlo)
    if (token && !result.has("Authorization")) {
      result.set("Authorization", `Bearer ${token}`);
    }

    if (!(data instanceof FormData) && !result.has("Content-Type")) {
      result.set("Content-Type", "application/json");
    }

    return result;
  }

  /** Convierte el cuerpo de la petición al formato requerido. */
  buildBody(data) {
    if (data === undefined || data === null) return undefined;
    if (data instanceof FormData) return data;
    return JSON.stringify(data);
  }
}

const apiService = APIService.getInstance();

export { APIService, apiService };
