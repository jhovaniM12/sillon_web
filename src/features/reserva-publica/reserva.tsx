"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AlertCircle, MessageCircle, RefreshCw } from "lucide-react";
import { MarcaSillon } from "@/components/marca";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ErrorApi } from "@/lib/http";
import { cargarSalon, type Salon } from "./api";
import { Flujo } from "./flujo";

export default function Reserva({ slug }: { slug: string }) {
  const [salon, setSalon] = useState<Salon>();
  const [error, setError] = useState("");
  const [intento, setIntento] = useState(0);

  useEffect(() => {
    if (!process.env.NEXT_PUBLIC_API_URL) return;
    const controller = new AbortController();
    cargarSalon(slug, controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) setSalon(data);
      })
      .catch((e) => {
        if (!controller.signal.aborted)
          setError(
            e instanceof ErrorApi
              ? e.message
              : "No pudimos cargar el salón. Comprueba tu conexión.",
          );
      });
    return () => controller.abort();
  }, [slug, intento]);

  return (
    <main className="min-h-dvh bg-crema text-foreground">
      <div className="mx-auto flex min-h-dvh max-w-[620px] flex-col px-4 pt-4 sm:px-8 sm:pt-6">
        <div className="mb-4 flex items-center justify-between gap-3">
          <MarcaSillon variante="compacta" tema="claro" tamano="sm" />
          {salon && (
            <Button
              asChild
              variant="outline"
              size="sm"
              className="h-9 rounded-full border-border bg-card px-3.5 text-xs font-semibold text-bosque shadow-2xs hover:bg-papel"
            >
              <Link href={"/reservar/" + encodeURIComponent(slug) + "/consulta"}>
                <MessageCircle className="size-3.5 text-ocre" />
                Consultar al salón
              </Link>
            </Button>
          )}
        </div>

        {!process.env.NEXT_PUBLIC_API_URL ? (
          <Alert variant="destructive" className="my-6 bg-red-50/80">
            <AlertCircle />
            <AlertTitle>Configuración pendiente</AlertTitle>
            <AlertDescription>
              Falta configurar <code>NEXT_PUBLIC_API_URL</code>.
            </AlertDescription>
          </Alert>
        ) : salon ? (
          <Flujo
            salon={salon}
            slug={slug}
            reiniciar={() => {
              setSalon(undefined);
              setIntento((previo) => previo + 1);
            }}
          />
        ) : error ? (
          <div className="my-6 space-y-4">
            <Alert variant="destructive" className="bg-red-50/80">
              <AlertCircle />
              <AlertTitle>No pudimos cargar el salón</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
            <Button
              variant="outline"
              className="rounded-xl bg-card"
              onClick={() => {
                setError("");
                setIntento((previo) => previo + 1);
              }}
            >
              <RefreshCw className="size-4" />
              Reintentar
            </Button>
          </div>
        ) : (
          <div role="status" aria-label="Cargando salón…" className="space-y-5">
            <Skeleton className="h-44 w-full rounded-2xl" />
            <div className="grid grid-cols-3 gap-2">
              <Skeleton className="h-9 rounded-xl" />
              <Skeleton className="h-9 rounded-xl" />
              <Skeleton className="h-9 rounded-xl" />
            </div>
            <div className="space-y-3">
              <Skeleton className="h-24 w-full rounded-2xl" />
              <Skeleton className="h-24 w-full rounded-2xl" />
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
