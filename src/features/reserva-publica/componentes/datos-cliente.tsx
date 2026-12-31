import type { FormEvent, ReactNode } from "react";
import {
  AlertCircle,
  Calendar,
  Clock,
  Loader2,
  Phone,
  SendHorizontal,
  ShieldCheck,
  User,
} from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { fechaTexto, hora } from "@/lib/formato";

type Props = {
  resumen: ReactNode;
  fecha: string;
  turno: string;
  nombre: string;
  telefono: string;
  onNombre: (nombre: string) => void;
  onTelefono: (telefono: string) => void;
  solicitar: (event: FormEvent<HTMLFormElement>) => void;
  enviando: boolean;
  error: string;
};

export function DatosCliente({
  resumen,
  fecha,
  turno,
  nombre,
  telefono,
  onNombre,
  onTelefono,
  solicitar,
  enviando,
  error,
}: Props) {
  return (
    <form onSubmit={solicitar} className="flex flex-1 flex-col">
      <div className="space-y-1">
        <h2 className="font-marca text-3xl leading-tight font-bold tracking-tight text-tinta">
          Revisa tu solicitud
        </h2>
        <p className="text-sm text-muted-foreground">
          Verifica tu turno y déjanos tus datos para confirmarlo.
        </p>
      </div>

      <div className="my-5 rounded-2xl border border-white/10 bg-bosque p-5 text-crema">
        {resumen}
        <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-dashed border-white/25 pt-4 text-xs font-medium text-crema/90 sm:text-sm">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="size-4 text-ocre" />
            {fechaTexto(fecha, {
              weekday: "short",
              day: "numeric",
              month: "long",
            })}
          </span>
          <span className="inline-flex items-center gap-1.5 tabular-nums">
            <Clock className="size-4 text-ocre" />
            {hora(turno)}
          </span>
        </div>
      </div>

      <Card className="mb-8 rounded-xl shadow-none">
        <CardContent className="space-y-4">
          <fieldset disabled={enviando} className="space-y-4">
            <div className="grid gap-1.5">
              <Label htmlFor="cliente-nombre">Nombre completo</Label>
              <div className="relative">
                <User className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="cliente-nombre"
                  required
                  autoComplete="name"
                  maxLength={255}
                  placeholder="Tu nombre"
                  value={nombre}
                  onChange={(e) => onNombre(e.target.value)}
                  className="h-11 rounded-xl bg-card pl-10"
                />
              </div>
            </div>

            <div className="grid gap-1.5">
              <Label htmlFor="cliente-telefono">Celular</Label>
              <div className="relative">
                <Phone className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-bosque" />
                <Input
                  id="cliente-telefono"
                  required
                  type="tel"
                  autoComplete="tel"
                  minLength={7}
                  maxLength={30}
                  placeholder="Ej. 300 123 4567"
                  value={telefono}
                  onChange={(e) => onTelefono(e.target.value)}
                  className="h-11 rounded-xl bg-card pl-10"
                />
              </div>
            </div>

            <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <ShieldCheck className="size-4 shrink-0 text-bosque" />
              Puedes reservar sin crear una cuenta. Solo usaremos tu celular
              para confirmar el turno.
            </p>
          </fieldset>
        </CardContent>
      </Card>

      <footer className="sticky bottom-0 mt-auto border-t border-border bg-crema pt-3 pb-[max(1rem,env(safe-area-inset-bottom))]">
        {error && (
          <Alert variant="destructive" className="mb-3 bg-red-50/80">
            <AlertCircle />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}
        <Button
          type="submit"
          size="lg"
          disabled={enviando}
          className="h-12 w-full justify-between rounded-[10px] px-4 text-[15px] font-semibold"
        >
          {enviando ? (
            <Loader2 className="size-4 animate-spin" />
          ) : (
            <SendHorizontal className="size-4" />
          )}
          {enviando ? "Enviando solicitud…" : "Solicitar reserva"}
        </Button>
      </footer>
    </form>
  );
}
