import { Suspense } from "react";
import { redirect } from "next/navigation";
import Link from "next/link";
import { AlertCircle } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { leerSesion } from "@/features/auth/sesion";
import { EsqueletoContenido } from "@/features/personal/esqueleto";
import { cargarFicha } from "@/features/salon/api";
import { FichaSalon } from "@/features/salon/ficha";
import { ErrorApi } from "@/lib/http";

export const metadata = { title: "Mi salón | Sillón" };

export default function PaginaSalon() {
  return (
    <Suspense
      fallback={<EsqueletoContenido titulo="Cargando datos del salón…" />}
    >
      <Contenido />
    </Suspense>
  );
}

async function Contenido() {
  const sesion = await leerSesion();
  if (sesion.rol !== "DUENO") redirect("/agenda");

  let datos;
  try {
    datos = await cargarFicha(sesion.token);
  } catch (error) {
    if (error instanceof ErrorApi && error.status === 401) redirect("/login");
    return (
      <main className="mx-auto max-w-lg space-y-4 p-6">
        <Alert variant="destructive">
          <AlertCircle />
          <AlertDescription>
            {error instanceof ErrorApi
              ? error.message
              : "No pudimos cargar los datos del salón."}
          </AlertDescription>
        </Alert>
        <Button asChild>
          <Link href="/agenda">Volver a la agenda</Link>
        </Button>
      </main>
    );
  }

  return (
    <div className="animar-entrada">
      <FichaSalon {...datos} />
    </div>
  );
}
