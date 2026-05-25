/** Utilidades para manipular y formatear fechas. */
export class DateUtils {
  static DEFAULT_LOCALE = "es-GT";

  /** Formatea una fecha según la configuración regional. */
  static format(date, locale, options) {
    try {
      const d = this.toDate(date);
      if (!d) return "";
      const loc = locale || this.DEFAULT_LOCALE;
      return d.toLocaleDateString(loc, options);
    } catch {
      return "";
    }
  }

  /** Verifica si una fecha es válida. */
  static isValid(date) {
    const d = this.toDate(date);
    return d !== null && !isNaN(d.getTime());
  }

  /** Convierte una fecha a formato ISO 8601. */
  static toIso(date) {
    try {
      const d = this.toDate(date);
      if (!d || !this.isValid(d)) return "";
      return d.toISOString();
    } catch {
      return "";
    }
  }

  /** Verifica si la primera fecha es anterior a la segunda. */
  static isBefore(a, b) {
    const dateA = this.toDate(a);
    const dateB = this.toDate(b);
    if (!dateA || !dateB) return false;
    return dateA.getTime() < dateB.getTime();
  }

  /** Verifica si la primera fecha es posterior a la segunda. */
  static isAfter(a, b) {
    const dateA = this.toDate(a);
    const dateB = this.toDate(b);
    if (!dateA || !dateB) return false;
    return dateA.getTime() > dateB.getTime();
  }

  /** Convierte cualquier valor a objeto Date. Retorna null si no es válida. */
  static toDate(value) {
    if (value instanceof Date) return value;
    if (typeof value === "string") {
      const d = new Date(value);
      return isNaN(d.getTime()) ? null : d;
    }
    if (typeof value === "number") return new Date(value);
    return null;
  }
}
