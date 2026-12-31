"use server";

import { redirect } from "next/navigation";
import { spring } from "@/lib/spring";
import { ErrorApi } from "@/lib/http";
import { borrarSesion, guardarSesion, type Sesion } from "./sesion";

export async function iniciarSesion(
  _anterior: { email: string; error: string },
  form: FormData,
) {
  const email = String(form.get("email") ?? "").trim();
  const password = String(form.get("password") ?? "");
  if (!email || !password.trim())
    return { email, error: "Escribe tu correo y contraseña." };
  try {
    const datos = await spring<Sesion & { expiraEnMinutos: number }>(
      "auth/login",
      undefined,
      {
        method: "POST",
        body: JSON.stringify({ email, password }),
      },
    );
    if (!(await guardarSesion(datos))) {
      return { email, error: "Esta cuenta no tiene acceso a la agenda." };
    }
  } catch (e) {
    const error =
      e instanceof ErrorApi && e.status === 401
        ? "Correo o contraseña incorrectos"
        : "No pudimos iniciar sesión. Vuelve a intentarlo.";
    return { email, error };
  }
  redirect("/agenda");
}

export async function cerrarSesion() {
  await borrarSesion();
  redirect("/login");
}
