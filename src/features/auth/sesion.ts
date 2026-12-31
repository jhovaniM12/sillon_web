import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export type Sesion = {
  token: string;
  nombre: string;
  rol: "DUENO" | "ESTILISTA";
  usuarioId: number;
  salonSlug: string;
};

const clave = "sillon-personal";
const opciones = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  path: "/agenda",
} as const;

function valida(datos: Sesion) {
  return (
    datos &&
    typeof datos.token === "string" &&
    datos.token.length > 0 &&
    (datos.rol === "DUENO" || datos.rol === "ESTILISTA") &&
    typeof datos.nombre === "string" &&
    Number.isSafeInteger(datos.usuarioId) &&
    typeof datos.salonSlug === "string" &&
    /^[a-z0-9-]+$/i.test(datos.salonSlug)
  );
}

export async function guardarSesion(
  datos: Sesion & { expiraEnMinutos: number },
) {
  if (!valida(datos) || !(datos.expiraEnMinutos > 0)) return false;
  const { token, nombre, rol, usuarioId, salonSlug } = datos;
  (await cookies()).set(
    clave,
    JSON.stringify({ token, nombre, rol, usuarioId, salonSlug }),
    {
      ...opciones,
      maxAge: datos.expiraEnMinutos * 60,
    },
  );
  return true;
}

export async function leerSesion(): Promise<Sesion> {
  const valor = (await cookies()).get(clave)?.value;
  if (valor) {
    try {
      const datos: Sesion = JSON.parse(valor);
      if (valida(datos)) return datos;
    } catch {
      // Una cookie incompleta requiere volver a iniciar sesión.
    }
  }
  redirect("/login");
}

export async function leerDueno() {
  const sesion = await leerSesion();
  if (sesion.rol !== "DUENO") redirect("/agenda");
  return sesion;
}

export async function borrarSesion() {
  (await cookies()).set(clave, "", { ...opciones, maxAge: 0 });
}
