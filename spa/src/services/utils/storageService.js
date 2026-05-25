import { localStorageService } from "../StorageService";

/** Servicio de almacenamiento con métodos específicos para sesión de usuario. */
export const storageService = {
  /** Retorna el usuario guardado o null. */
  getUser: () => localStorageService.get("user") ?? null,

  /** Retorna el access token guardado o null. */
  getToken: () => localStorageService.get("accessToken") ?? null,

  /** Guarda los datos del usuario. */
  setUser: (user) => localStorageService.set("user", user),

  /** Guarda el access token. */
  setToken: (token) => localStorageService.set("accessToken", token),

  /** Guarda el refresh token. */
  setRefreshToken: (token) =>
    localStorageService.set("refreshToken", token),

  /** Limpia todos los datos de la aplicación. */
  clear: () => localStorageService.clearAppData(),
};
