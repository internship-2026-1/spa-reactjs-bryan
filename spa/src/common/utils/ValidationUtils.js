/** Utilidades para validar entradas de formularios. */
export class ValidationUtils {
  /** Verifica si un valor es requerido (no vacío, null ni undefined). */
  static isRequired(value) {
    if (value === null || value === undefined) return false;
    if (typeof value === "string") return value.trim().length > 0;
    return true;
  }

  /** Valida si una cadena tiene formato de correo electrónico. */
  static isEmail(value) {
    if (typeof value !== "string") return false;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(value);
  }

  /** Verifica si la longitud de una cadena es >= al mínimo. */
  static minLength(value, min) {
    if (typeof value !== "string") return false;
    return value.length >= min;
  }

  /** Verifica si la longitud de una cadena es <= al máximo. */
  static maxLength(value, max) {
    if (typeof value !== "string") return false;
    return value.length <= max;
  }

  /** Valida un número telefónico (Guatemala con country="GT"). */
  static isPhone(value, country) {
    if (typeof value !== "string") return false;
    const cleaned = value.replace(/\D/g, "");
    if (country === "GT") return cleaned.length === 8;
    return cleaned.length >= 7 && cleaned.length <= 15;
  }
}
