/** Utilidades para formateo numérico. */
export class NumberUtils {
  static DEFAULT_LOCALE = "es-GT";
  static DEFAULT_CURRENCY = "GTQ";

  /** Formatea un número como moneda. */
  static formatCurrency(value, currency, locale) {
    const num = this.toNumber(value);
    if (num === null) return "0";
    const curr = currency || this.DEFAULT_CURRENCY;
    const loc = locale || this.DEFAULT_LOCALE;
    try {
      return new Intl.NumberFormat(loc, {
        style: "currency",
        currency: curr,
      }).format(num);
    } catch {
      return String(num);
    }
  }

  /** Formatea un número como porcentaje. */
  static formatPercent(value, decimals = 0) {
    const num = this.toNumber(value);
    if (num === null) return "0%";
    const percent = num * 100;
    return this.round(percent, decimals) + "%";
  }

  /** Redondea un número a la cantidad de decimales especificada. */
  static round(value, decimals = 0) {
    const num = this.toNumber(value);
    if (num === null) return 0;
    const factor = Math.pow(10, decimals);
    return Math.round(num * factor) / factor;
  }

  /** Convierte cualquier valor a número. Retorna null si no es válido. */
  static toNumber(value) {
    if (typeof value === "number") return isNaN(value) ? null : value;
    if (typeof value === "string") {
      const num = parseFloat(value);
      return isNaN(num) ? null : num;
    }
    return null;
  }
}
