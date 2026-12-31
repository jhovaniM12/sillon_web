import { Suspense } from "react";
import "@/features/reserva-publica/reserva.css";
import { Skeleton } from "@/components/ui/skeleton";
import Reserva from "@/features/reserva-publica/reserva";

export const metadata = {
  title: "Reservar | Sillón",
  description: "Elige tu servicio, profesional y horario.",
};

function EsqueletoReserva() {
  return (
    <div
      role="status"
      aria-label="Cargando salón…"
      className="mx-auto flex min-h-dvh max-w-[620px] flex-col gap-5 px-4 py-6 sm:px-8"
    >
      <div className="flex items-center justify-between">
        <Skeleton className="h-7 w-24" />
        <Skeleton className="h-9 w-36 rounded-full" />
      </div>
      <Skeleton className="h-44 w-full rounded-2xl" />
      <div className="grid grid-cols-3 gap-2">
        <Skeleton className="h-8 rounded-xl" />
        <Skeleton className="h-8 rounded-xl" />
        <Skeleton className="h-8 rounded-xl" />
      </div>
      <div className="space-y-3 pt-2">
        <Skeleton className="h-24 w-full rounded-2xl" />
        <Skeleton className="h-24 w-full rounded-2xl" />
      </div>
    </div>
  );
}

export default function Page({ params }: PageProps<"/reservar/[slug]">) {
  return (
    <Suspense fallback={<EsqueletoReserva />}>
      <Salon params={params} />
    </Suspense>
  );
}

async function Salon({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <Reserva key={slug} slug={slug} />;
}
