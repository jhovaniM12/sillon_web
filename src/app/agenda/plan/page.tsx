import { Suspense } from "react";
import { Check, Crown, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Formulario } from "@/components/formularios";
import { leerDueno } from "@/features/auth/sesion";
import { EsqueletoContenido } from "@/features/personal/esqueleto";
import { CargaPanelError } from "@/features/personal/error";
import { obtenerSalon } from "@/features/salon/api";
import { comprarSuscripcion } from "@/features/pagos/acciones";

export const metadata = { title: "Suscripción | Sillón" };

export default function PaginaPlan() {
  return (
    <Suspense fallback={<EsqueletoContenido titulo="Cargando plan…" />}>
      <Contenido />
    </Suspense>
  );
}

async function Contenido() {
  const sesion = await leerDueno();
  let salon;
  try {
    salon = await obtenerSalon(sesion.token);
  } catch (error) {
    return <CargaPanelError error={error} />;
  }

  const esPro = salon.plan === "PRO";

  return (
    <section className="animar-entrada mx-auto max-w-3xl space-y-6">
        <header className="border-b border-border pb-5">
          <p className="text-xs font-semibold tracking-wider text-bosque uppercase">
            Facturación
          </p>
          <h1 className="mt-1 font-marca text-3xl font-bold tracking-tight">
            Suscripción
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Consulta el plan activo y los créditos de IA de {salon.nombre}.
          </p>
        </header>

        <Card className="rounded-2xl shadow-2xs">
          <CardHeader>
            <CardTitle className="text-lg">Plan actual</CardTitle>
            <CardDescription>
              Estado de la cuenta y créditos disponibles para recordatorios.
            </CardDescription>
            <CardAction>
              <Badge
                variant={esPro ? "default" : "secondary"}
                className="px-3 py-1 text-xs font-semibold"
              >
                {esPro ? "Pro" : "Gratis"}
              </Badge>
            </CardAction>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between rounded-xl border border-border bg-papel/75 p-4">
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-xl bg-menta text-bosque">
                  <Sparkles className="size-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold">Créditos de IA</p>
                  <p className="text-xs text-muted-foreground">
                    Usados para generar recordatorios personalizados
                  </p>
                </div>
              </div>
              <span className="text-2xl font-bold text-bosque tabular-nums">
                {salon.creditosIa}
              </span>
            </div>
          </CardContent>
        </Card>

        {!esPro && (
          <Card className="overflow-hidden rounded-2xl border-bosque/30 bg-gradient-to-br from-card to-menta/20 shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-xl">
                <Crown className="size-5 text-ocre" />
                Plan Pro
              </CardTitle>
              <CardDescription>
                Revisa el precio y las condiciones de la suscripción en Stripe
                antes de confirmar.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <ul className="space-y-2 text-sm text-foreground">
                <li className="flex items-center gap-2">
                  <Check className="size-4 text-bosque" />
                  Más créditos mensuales de IA para recordatorios de citas
                </li>
                <li className="flex items-center gap-2">
                  <Check className="size-4 text-bosque" />
                  Pago seguro y administración directa mediante Stripe
                </li>
              </ul>
              <Separator />
              <Formulario
                accion={comprarSuscripcion}
                boton="Continuar a Stripe"
              />
            </CardContent>
          </Card>
        )}
      </section>
  );
}
