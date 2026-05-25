/** Utilidades para construir y manipular URLs. */
export class UrlUtils {
  /** Construye un query string a partir de un objeto, filtrando valores vacíos. */
  static buildQuery(params) {
    const entries = Object.entries(params)
      .filter(
        ([, value]) => value !== null && value !== undefined && value !== "",
      )
      .map(
        ([key, value]) =>
          `${encodeURIComponent(key)}=${encodeURIComponent(String(value))}`,
      );
    return entries.join("&");
  }

  /** Parsea una cadena query y retorna un objeto con los pares clave-valor. */
  static parseQuery(search) {
    const query = {};
    const params = new URLSearchParams(search);
    params.forEach((value, key) => {
      query[key] = value;
    });
    return query;
  }

  /** Une una URL base con una ruta manejando las barras correctamente. */
  static join(base, path) {
    const baseTrimmed = base.replace(/\/$/, "");
    const pathTrimmed = path.replace(/^\//, "");
    return baseTrimmed ? `${baseTrimmed}/${pathTrimmed}` : pathTrimmed;
  }

  /** Agrega parámetros de consulta a una URL existente. */
  static withQuery(url, params) {
    const query = this.buildQuery(params);
    if (!query) return url;
    const separator = url.includes("?") ? "&" : "?";
    return url + separator + query;
  }
}
