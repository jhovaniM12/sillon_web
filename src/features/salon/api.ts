import "server-only";
import { spring } from "@/lib/spring";

export type SalonResumen = { nombre: string; ciudad: string; slug: string };

export type DatosSalon = SalonResumen & {
  id: number;
  direccion: string;
  telefono: string;
  plan: "GRATIS" | "PRO";
  creditosIa: number;
  fechaCreacion: string;
  configuracion: {
    horaApertura: string;
    horaCierre: string;
    abreDomingos: boolean;
    intervaloMinutos: number;
  };
};

type Estilista = {
  id: number;
  nombre: string;
  email: string;
  activo: boolean;
  servicios: string[];
};

export type Servicio = {
  id: number;
  nombre: string;
  descripcion: string | null;
  precio: number;
  duracionMinutos: number;
  activo: boolean;
};

export function obtenerSalon(token: string) {
  return spring<DatosSalon>("salon", token);
}

export function obtenerEquipo(token: string) {
  return spring<Estilista[]>("estilistas", token);
}

export async function cargarFicha(token: string) {
  const [salon, equipo, servicios] = await Promise.all([
    obtenerSalon(token),
    obtenerEquipo(token),
    spring<Servicio[]>("servicios", token),
  ]);
  return { salon, equipo, servicios };
}
