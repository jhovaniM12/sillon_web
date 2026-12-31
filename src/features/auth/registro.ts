"use server";

import { redirect } from "next/navigation";
import { errorOperacion, texto } from "@/lib/formulario";
import { spring } from "@/lib/spring";
import { guardarSesion, type Sesion } from "./sesion";

export async function registrarSalon(datos: FormData) {
  let redirectLogin = false;
  try {
    const alta = await spring<Sesion & { expiraEnMinutos: number }>(
      "auth/registro",
      undefined,
      {
        method: "POST",
        body: JSON.stringify({
          salonNombre: texto(datos, "salonNombre"),
          ciudad: texto(datos, "ciudad"),
          direccion: texto(datos, "direccion"),
          telefono: texto(datos, "telefono"),
          nombre: texto(datos, "nombre"),
          email: texto(datos, "email"),
          password: datos.get("password"),
        }),
      },
    );
    if (!(await guardarSesion(alta))) redirectLogin = true;
  } catch (error) {
    return errorOperacion(error, "No pudimos registrar el salón.");
  }
  redirect(redirectLogin ? "/login" : "/agenda/salon");
}
