import { ErrorApi } from "./http";

export function texto(datos: FormData, nombre: string) {
  const valor = datos.get(nombre);
  return typeof valor === "string" ? valor.trim() : "";
}

export function errorOperacion(error: unknown, mensaje: string) {
  return { error: error instanceof ErrorApi ? error.message : mensaje };
}
