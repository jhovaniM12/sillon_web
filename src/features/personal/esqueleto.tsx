import { Skeleton } from "@/components/ui/skeleton";

export function EsqueletoContenido({ titulo }: { titulo?: string }) {
  return (
    <div
      role="status"
      aria-label={titulo ?? "Cargando…"}
      className="space-y-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-5">
        <div className="space-y-2">
          <Skeleton className="h-4 w-28" />
          <Skeleton className="h-8 w-64" />
        </div>
        <Skeleton className="h-10 w-36 rounded-xl" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Skeleton className="h-24 rounded-2xl" />
        <Skeleton className="h-24 rounded-2xl" />
        <Skeleton className="h-24 rounded-2xl" />
        <Skeleton className="h-24 rounded-2xl" />
      </div>
      <Skeleton className="h-80 rounded-2xl" />
    </div>
  );
}

export function EsqueletoPanel({ titulo }: { titulo?: string }) {
  return (
    <div
      role="status"
      aria-label={titulo ?? "Cargando…"}
      className="mx-auto flex min-h-dvh max-w-[1920px] flex-col md:flex-row"
    >
      <aside className="hidden bg-tinta p-6 md:flex md:w-64 md:shrink-0 md:flex-col md:gap-6">
        <Skeleton className="h-9 w-32 bg-white/10" />
        <Skeleton className="h-10 w-full rounded-xl bg-white/10" />
        <div className="space-y-2 pt-2">
          <Skeleton className="h-10 w-full rounded-xl bg-white/10" />
          <Skeleton className="h-10 w-full rounded-xl bg-white/10" />
          <Skeleton className="h-10 w-full rounded-xl bg-white/10" />
          <Skeleton className="h-10 w-full rounded-xl bg-white/10" />
        </div>
      </aside>
      <main className="flex-1 p-5 md:p-7 xl:p-10">
        <EsqueletoContenido titulo={titulo} />
      </main>
    </div>
  );
}
