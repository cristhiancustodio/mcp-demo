import axios, { AxiosError } from "axios";
import { getConfig } from "./config.js";

/**
 * Cliente HTTP único. El interceptor añade baseURL y token en cada petición,
 * por eso las tools solo indican ruta y parámetros: api.get("/users", { params }).
 */
export const api = axios.create({ timeout: 10_000 });

api.interceptors.request.use((req) => {
  const { apiUrl, apiJwt } = getConfig();
  if (!apiJwt) throw new Error("Falta API_JWT (defínelo en el archivo .env).");
  req.baseURL = apiUrl;
  req.headers.set("Authorization", `Bearer ${apiJwt}`);
  return req;
});

/** Convierte cualquier error en un texto legible para el modelo. */
export function errorMessage(err: unknown): string {
  if (err instanceof AxiosError) {
    if (err.response) {
      return `La API respondió ${err.response.status}: ${JSON.stringify(err.response.data)}`;
    }
    return `No se pudo conectar con la API (${err.code ?? err.message}).`;
  }
  return err instanceof Error ? err.message : String(err);
}
