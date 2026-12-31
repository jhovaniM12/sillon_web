import { Suspense } from "react";
import Link from "next/link";
import { AlertCircle, ArrowLeft, Sparkles } from "lucide-react";
import { MarcaSillon } from "@/components/marca";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Chat } from "@/features/consultas/chat";
import { ErrorApi } from "@/lib/http";
import { spring } from "@/lib/spring";

export const metadata = { title: "Consultar al salón | Sillón" };

function EsqueletoConsulta() {
  return (
    <main
      role="status"
      aria-label="Cargando consulta…"
      className="mx-auto max-w-2xl space-y-5 px-4 py-6 sm:px-6"
    >
      <div className="flex items-center justify-between">
        <Skeleton className="h-8 w-24" />
        <Skeleton className="h-9 w-36 rounded-full" />
      </div>
      <Skeleton className="h-[440px] w-full rounded-2xl" />
    </main>
  );
}

export default function Consulta({
  params,
}: PageProps<"/reservar/[slug]/consulta">) {
  return (
    <Suspense fallback={<EsqueletoConsulta />}>
      <Contenido params={params} />
    </Suspense>
  );
}

async function Contenido({
  params,
}: Pick<PageProps<"/reservar/[slug]/consulta">, "params">) {
  const { slug } = await params;
  let salon;
  try {
    salon = await spring<{ nombre: string }>(
      "publico/salones/" + encodeURIComponent(slug),
    );
  } catch (error) {
    return (
      <main className="mx-auto max-w-lg space-y-4 px-4 py-10">
        <Alert variant="destructive" className="bg-red-50/80">
          <AlertCircle />
          <AlertTitle>No pudimos cargar el salón</AlertTitle>
          <AlertDescription>
            {error instanceof ErrorApi
              ? error.message
              : "Comprueba el enlace o inténtalo de nuevo."}
          </AlertDescription>
        </Alert>
        <Button asChild variant="outline" className="rounded-xl bg-card">
          <Link href={"/reservar/" + encodeURIComponent(slug)}>
            <ArrowLeft className="size-4" />
            Volver a la reserva
          </Link>
        </Button>
      </main>
    );
  }

  return (
    <main className="min-h-dvh bg-crema">
      <div className="mx-auto max-w-2xl px-4 py-5 sm:px-6 sm:py-8">
        <div className="mb-5 flex items-center justify-between gap-3">
          <MarcaSillon variante="compacta" tema="claro" tamano="sm" />
          <Button
            asChild
            variant="outline"
            size="sm"
            className="h-9 rounded-full border-border bg-card px-3.5 text-xs font-semibold text-bosque shadow-2xs hover:bg-papel"
          >
            <Link href={"/reservar/" + encodeURIComponent(slug)}>
              <ArrowLeft className="size-3.5" />
              Volver a la reserva
            </Link>
          </Button>
        </div>

        <Card className="animar-entrada overflow-hidden rounded-2xl border-border/90 bg-card py-0 shadow-lg shadow-tinta/5">
          <CardHeader className="relative isolate gap-2 border-b border-white/10 bg-tinta px-6 py-6 text-crema">
            <div className="pointer-events-none absolute -top-16 -right-16 size-48 rounded-full bg-bosque/60 blur-3xl" />
            <Badge
              variant="outline"
              className="relative w-fit gap-1 border-ocre/50 bg-bosque/60 px-2.5 py-0.5 text-[11px] font-semibold text-crema"
            >
              <Sparkles className="size-3 text-ocre" />
              Asistente del salón
            </Badge>
            <CardTitle className="relative font-marca text-2xl font-bold tracking-tight text-white wrap-anywhere sm:text-3xl">
              Consulta con {salon.nombre}
            </CardTitle>
            <CardDescription className="relative text-sm text-crema/80">
              Pregunta por servicios, precios, horarios o deja una solicitud
              para que el equipo te responda.
            </CardDescription>
          </CardHeader>

          <CardContent className="p-6">
            <Chat slug={slug} salon={salon.nombre} />
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
