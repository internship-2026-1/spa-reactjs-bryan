import config from "../config";

/** Servicio que envuelve un Storage (localStorage o sessionStorage). */
class StorageService {
  storage;

  constructor(storage) {
    this.storage = storage;
  }

  /** Guarda un valor serializado con namespace de aplicación. */
  set(key, value) {
    try {
      this.storage.setItem(this.getKey(key), JSON.stringify(value));
    } catch {
      return;
    }
  }

  /** Obtiene un valor parseado o retorna fallback si no existe. */
  get(key, fallback) {
    try {
      const value = this.storage.getItem(this.getKey(key));
      if (value === null) return fallback;
      return JSON.parse(value);
    } catch {
      return fallback;
    }
  }

  /** Elimina una clave del storage de la aplicación. */
  remove(key) {
    try {
      this.storage.removeItem(this.getKey(key));
    } catch {
      return;
    }
  }

  /** Elimina solo las claves que pertenecen a la aplicación. */
  clearAppData() {
    try {
      const keys = Object.keys(this.storage).filter((key) =>
        key.startsWith(`${config.app.namespace}:`),
      );
      keys.forEach((key) => this.storage.removeItem(key));
    } catch {
      return;
    }
  }

  /** Agrega el namespace de la aplicación a la clave. */
  getKey(key) {
    return `${config.app.namespace}:${key}`;
  }
}

const localStorageService = new StorageService(window.localStorage);
const sessionStorageService = new StorageService(window.sessionStorage);

export { StorageService, localStorageService, sessionStorageService };
