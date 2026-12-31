import { Suspense } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
} from "@/components/ui/card";
import { spring } from "@/lib/spring";

export const metadata = { title: "Resultado de la suscripción | Sillón" };

export default function PaginaResultado({
  searchParams,
}: PageProps<"/api/pagos/resultado">) {
  return (
    <Suspense
      fallback={
        <p className="p-6" role="status">
          Consultando resultado…
        </p>
      }
    >
      <Resultado searchParams={searchParams} />
    </Suspense>
  );
}

async function Resultado({
  searchParams,
}: Pick<PageProps<"/api/pagos/resultado">, "searchParams">) {
  const { estado } = await searchParams;
  let titulo = "Resultado del pago";
  let mensaje = "Consulta el estado de tu suscripción en el panel.";
  if (estado === "exito" || estado === "cancelado") {
    try {
      const resultado = await spring<{ mensaje: string }>(
        "pagos/resultado?estado=" + estado,
      );
      mensaje = resultado.mensaje;
      titulo = estado === "exito" ? "Pago en procesamiento" : "Pago cancelado";
    } catch {
      mensaje =
        "No pudimos obtener el resultado. Revisa tu plan antes de iniciar otro pago.";
    }
  }

  return (
    <main className="mx-auto max-w-md p-4 sm:py-12">
      <Card>
        <CardHeader>
          <h1 className="text-xl font-semibold">{titulo}</h1>
          <CardDescription>{mensaje}</CardDescription>
        </CardHeader>
        <CardContent>
          <Button asChild>
            <Link href="/agenda/plan">Volver a suscripción</Link>
          </Button>
        </CardContent>
      </Card>
    </main>
  );
}
