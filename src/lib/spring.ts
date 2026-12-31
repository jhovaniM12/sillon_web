import "server-only";
import { consultar, ErrorApi } from "./http";

export function spring<T>(
  ruta: string,
  token?: string,
  opciones: RequestInit = {},
) {
  const base = process.env.NEXT_PUBLIC_API_URL?.replace(/\/+$/, "");
  if (!base) throw new ErrorApi(503, "Falta configurar NEXT_PUBLIC_API_URL.");
  const headers = new Headers(opciones.headers);
  if (token) headers.set("Authorization", "Bearer " + token);
  if (opciones.body) headers.set("Content-Type", "application/json");
  return consultar<T>(base + "/api/" + ruta, {
    ...opciones,
    headers,
    redirect: "error",
    signal: AbortSignal.timeout(15000),
  });
}
