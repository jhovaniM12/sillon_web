"use client";

import { useState, useTransition } from "react";
import { Check, Copy, Loader2, Sparkles } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { generarRecordatorio } from "../operaciones";

export function Recordatorio({ citaId }: { citaId: number }) {
  const [resultado, mostrar] =
    useState<Awaited<ReturnType<typeof generarRecordatorio>>>();
  const [pendiente, iniciar] = useTransition();
  const [copiado, setCopiado] = useState(false);

  async function copiar(texto: string) {
    try {
      await navigator.clipboard.writeText(texto);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2000);
    } catch {
      // Si el navegador bloquea el portapapeles, el usuario puede copiar desde el textarea.
    }
  }

  return (
    <section className="rounded-2xl border border-bosque/20 bg-gradient-to-br from-papel to-menta/30 p-4">
      <div className="flex items-center justify-between gap-2">
        <h3 className="flex items-center gap-2 text-sm font-semibold text-bosque">
          <Sparkles className="size-4 text-ocre" />
          Recordatorio con IA
        </h3>
        <Badge
          variant="outline"
          className="border-bosque/20 bg-card/80 text-[11px] text-bosque"
        >
          1 crédito
        </Badge>
      </div>
      <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
        Redacta un mensaje personalizado listo para enviar por WhatsApp o SMS al
        cliente.
      </p>

      {!resultado?.recordatorio && (
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="mt-3 rounded-xl bg-card"
          disabled={pendiente}
          onClick={() =>
            iniciar(async () => mostrar(await generarRecordatorio(citaId)))
          }
        >
          {pendiente ? (
            <Loader2 className="size-3.5 animate-spin" />
          ) : (
            <Sparkles className="size-3.5 text-ocre" />
          )}
          {pendiente ? "Generando borrador…" : "Generar borrador"}
        </Button>
      )}

      {resultado?.error && (
        <Alert variant="destructive" className="mt-3 bg-red-50/80">
          <AlertDescription>{resultado.error}</AlertDescription>
        </Alert>
      )}

      {resultado?.recordatorio && (
        <div className="mt-3 space-y-2.5">
          <Textarea
            aria-label="Borrador para copiar"
            value={resultado.recordatorio.mensaje}
            readOnly
            className="min-h-24 bg-card text-sm"
          />
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs text-muted-foreground">
              Para {resultado.recordatorio.telefonoCliente} ·{" "}
              {resultado.recordatorio.creditosRestantes} créditos restantes
            </p>
            <Button
              type="button"
              size="sm"
              variant="secondary"
              className="rounded-lg"
              onClick={() => copiar(resultado.recordatorio!.mensaje)}
            >
              {copiado ? (
                <>
                  <Check className="size-3.5 text-bosque" /> Copiado
                </>
              ) : (
                <>
                  <Copy className="size-3.5" /> Copiar
                </>
              )}
            </Button>
          </div>
        </div>
      )}
    </section>
  );
}
