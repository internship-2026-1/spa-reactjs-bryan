/** Utilidades para manipular cadenas de texto. */
export class StringUtils {
  /** Convierte el primer carácter a mayúscula. */
  static capitalize(value) {
    const str = this.toString(value);
    return str.length > 0 ? str[0].toUpperCase() + str.slice(1) : "";
  }

  /** Convierte cada palabra a mayúscula inicial (Title Case). */
  static toTitleCase(value) {
    const str = this.toString(value);
    return str
      .split(" ")
      .map((word) => this.capitalize(word))
      .join(" ");
  }

  /** Trunca una cadena a una longitud máxima y agrega un sufijo opcional. */
  static truncate(value, max, suffix = "...") {
    const str = this.toString(value);
    return str.length > max ? str.slice(0, max) + suffix : str;
  }

  /** Normaliza espacios en blanco. */
  static normalizeSpaces(value) {
    const str = this.toString(value);
    return str.trim().replace(/\s+/g, " ");
  }

  /** Convierte cualquier valor a cadena. Retorna "" si es null/undefined. */
  static toString(value) {
    if (value === null || value === undefined) return "";
    return String(value);
  }
}
