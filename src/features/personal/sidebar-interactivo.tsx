"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  CalendarDays,
  ExternalLink,
  Inbox,
  LogOut,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  Store,
  Wallet,
} from "lucide-react";
import { MarcaSillon } from "@/components/marca";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cerrarSesion } from "@/features/auth/acciones";
import type { Sesion } from "@/features/auth/sesion";
import type { SalonResumen } from "@/features/salon/api";
import { iniciales } from "@/lib/formato";
import { cn } from "@/lib/utils";

const CLAVE_COLAPSADO = "sillon-sidebar-colapsado";

type Vista = "agenda" | "salon" | "solicitudes" | "plan";

type Props = {
  salon: SalonResumen;
  sesion: Pick<Sesion, "nombre" | "rol">;
};

type ItemNav = {
  id: Vista | "reserva";
  etiqueta: string;
  href: string;
  icono: ReactNode;
  externo?: boolean;
};

function detectarVista(pathname: string): Vista {
  if (pathname.startsWith("/agenda/salon")) return "salon";
  if (pathname.startsWith("/agenda/solicitudes")) return "solicitudes";
  if (pathname.startsWith("/agenda/plan")) return "plan";
  return "agenda";
}

export function SidebarInteractivo({ salon, sesion }: Props) {
  const pathname = usePathname();
  const vista = detectarVista(pathname);
  const [colapsado, setColapsado] = useState(false);
  const [menuMovil, setMenuMovil] = useState(false);

  useEffect(() => {
    try {
      if (localStorage.getItem(CLAVE_COLAPSADO) === "1") {
        setColapsado(true);
      }
    } catch {
      // Ignorar si el almacenamiento está restringido.
    }
  }, []);

  function alternarColapso() {
    setColapsado((prev) => {
      const siguiente = !prev;
      try {
        localStorage.setItem(CLAVE_COLAPSADO, siguiente ? "1" : "0");
      } catch {
        // Ignorar si el almacenamiento está restringido.
      }
      return siguiente;
    });
  }

  const itemsPrincipales: ItemNav[] = [
    {
      id: "agenda",
      etiqueta: "Agenda",
      href: "/agenda",
      icono: <CalendarDays className="size-[18px] shrink-0" />,
    },
    ...(sesion.rol === "DUENO"
      ? [
          {
            id: "salon" as const,
            etiqueta: "Mi salón",
            href: "/agenda/salon",
            icono: <Store className="size-[18px] shrink-0" />,
          },
          {
            id: "solicitudes" as const,
            etiqueta: "Solicitudes",
            href: "/agenda/solicitudes",
            icono: <Inbox className="size-[18px] shrink-0" />,
          },
          {
            id: "plan" as const,
            etiqueta: "Suscripción",
            href: "/agenda/plan",
            icono: <Wallet className="size-[18px] shrink-0" />,
          },
        ]
      : []),
  ];

  const enlacePublico: ItemNav = {
    id: "reserva",
    etiqueta: "Reserva pública",
    href: "/reservar/" + encodeURIComponent(salon.slug),
    icono: <ExternalLink className="size-[18px] shrink-0 text-ocre" />,
    externo: true,
  };

  function renderNavLink(
    item: ItemNav,
    compacto: boolean,
    alNavegar?: () => void,
  ) {
    const activo = item.id === vista;
    const boton = (
      <Button
        asChild
        variant="ghost"
        className={cn(
          "relative h-10 rounded-xl text-sm font-medium transition-all duration-150",
          compacto ? "w-11 justify-center px-0" : "w-full justify-start gap-3 px-3",
          activo
            ? "bg-bosque text-crema shadow-xs ring-1 ring-ocre/45 hover:bg-bosque hover:text-white before:absolute before:inset-y-2 before:left-0 before:w-[3px] before:rounded-r-full before:bg-ocre"
            : "text-crema/75 hover:bg-white/[0.07] hover:text-crema",
        )}
      >
        <Link
          href={item.href}
          target={item.externo ? "_blank" : undefined}
          rel={item.externo ? "noopener noreferrer" : undefined}
          aria-current={activo ? "page" : undefined}
          aria-label={compacto ? item.etiqueta : undefined}
          onClick={alNavegar}
        >
          {item.icono}
          {!compacto && <span className="truncate">{item.etiqueta}</span>}
        </Link>
      </Button>
    );

    if (!compacto) return <div key={item.id}>{boton}</div>;

    return (
      <Tooltip key={item.id}>
        <TooltipTrigger asChild>{boton}</TooltipTrigger>
        <TooltipContent side="right">{item.etiqueta}</TooltipContent>
      </Tooltip>
    );
  }

  return (
    <TooltipProvider delayDuration={80}>
      {/* Barra superior en móvil con drawer Sheet */}
      <header className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-white/10 bg-tinta px-4 py-3 text-crema shadow-sm md:hidden">
        <div className="flex min-w-0 items-center gap-2.5">
          <Link href="/agenda" className="shrink-0">
            <MarcaSillon variante="isotipo" tema="oscuro" tamano="sm" />
          </Link>
          <div className="min-w-0">
            <p className="font-marca text-lg leading-none font-bold">Sillón</p>
            <p className="mt-0.5 truncate text-xs text-crema/70">
              {salon.nombre}
            </p>
          </div>
        </div>

        <Sheet open={menuMovil} onOpenChange={setMenuMovil}>
          <SheetTrigger asChild>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label="Abrir menú de navegación"
              className="size-10 rounded-xl border border-white/15 bg-white/[0.05] text-crema hover:bg-white/10 hover:text-white"
            >
              <Menu className="size-5" />
            </Button>
          </SheetTrigger>
          <SheetContent
            side="left"
            className="flex w-[280px] flex-col border-white/10 bg-tinta p-0 text-crema"
          >
            <SheetHeader className="border-b border-white/10 px-5 py-5">
              <SheetTitle className="text-left">
                <MarcaSillon variante="completa" tema="oscuro" tamano="sm" />
              </SheetTitle>
              <div className="mt-3 flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2">
                <span className="size-2 shrink-0 rounded-full bg-emerald-400" />
                <span className="truncate text-xs font-medium text-crema/90">
                  {salon.nombre}
                </span>
              </div>
            </SheetHeader>

            <nav
              aria-label="Navegación móvil"
              className="flex flex-1 flex-col gap-1.5 px-3 py-4"
            >
              <p className="px-3 pb-1 text-[11px] font-semibold tracking-wider text-crema/45 uppercase">
                Gestión
              </p>
              {itemsPrincipales.map((item) =>
                renderNavLink(item, false, () => setMenuMovil(false)),
              )}
              <Separator className="my-2 bg-white/10" />
              {renderNavLink(enlacePublico, false, () => setMenuMovil(false))}
            </nav>

            <div className="border-t border-white/10 p-4">
              <div className="mb-3 flex items-center gap-3 px-1">
                <Avatar className="size-9 ring-1 ring-ocre/40">
                  <AvatarFallback className="bg-bosque text-xs font-semibold text-crema">
                    {iniciales(sesion.nombre)}
                  </AvatarFallback>
                </Avatar>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-crema">
                    {sesion.nombre}
                  </p>
                  <p className="truncate text-xs text-crema/65">
                    {sesion.rol === "DUENO" ? "Dueño" : "Estilista"} ·{" "}
                    {salon.ciudad}
                  </p>
                </div>
              </div>
              <form action={cerrarSesion}>
                <Button
                  variant="ghost"
                  type="submit"
                  className="h-9 w-full justify-start gap-2 rounded-xl px-3 text-xs text-crema/75 hover:bg-white/10 hover:text-white"
                >
                  <LogOut className="size-3.5" /> Cerrar sesión
                </Button>
              </form>
            </div>
          </SheetContent>
        </Sheet>
      </header>

      {/* Sidebar colapsable en escritorio */}
      <aside
        className={cn(
          "hidden border-r border-white/10 bg-tinta text-crema transition-[width] duration-200 ease-out md:sticky md:top-0 md:flex md:h-dvh md:shrink-0 md:flex-col md:overflow-x-hidden md:overflow-y-auto",
          colapsado ? "md:w-[78px] md:px-3 md:py-5" : "md:w-64 md:px-4 md:py-6",
        )}
      >
        <div
          className={cn(
            "flex items-center gap-2",
            colapsado ? "flex-col gap-3" : "justify-between px-1",
          )}
        >
          <Link
            href="/agenda"
            className="transition-opacity hover:opacity-90"
            aria-label="Sillón - Ir a la agenda"
          >
            <MarcaSillon
              variante={colapsado ? "isotipo" : "compacta"}
              tema="oscuro"
              tamano="sm"
            />
          </Link>

          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                onClick={alternarColapso}
                aria-label={colapsado ? "Expandir menú" : "Colapsar menú"}
                aria-expanded={!colapsado}
                className="size-8 shrink-0 rounded-lg text-crema/70 hover:bg-white/10 hover:text-crema"
              >
                {colapsado ? (
                  <PanelLeftOpen className="size-4" />
                ) : (
                  <PanelLeftClose className="size-4" />
                )}
              </Button>
            </TooltipTrigger>
            <TooltipContent side="right">
              {colapsado ? "Expandir menú" : "Colapsar menú"}
            </TooltipContent>
          </Tooltip>
        </div>

        {!colapsado ? (
          <div className="mt-4 flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2">
            <span className="size-2 shrink-0 rounded-full bg-emerald-400" />
            <p className="truncate text-[13px] font-medium text-crema/90">
              {salon.nombre}
            </p>
          </div>
        ) : (
          <Tooltip>
            <TooltipTrigger asChild>
              <div className="mx-auto mt-4 flex size-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04]">
                <span className="size-2.5 rounded-full bg-emerald-400" />
              </div>
            </TooltipTrigger>
            <TooltipContent side="right">{salon.nombre}</TooltipContent>
          </Tooltip>
        )}

        <Separator className="my-5 bg-white/10" />

        <div className="space-y-1.5">
          {!colapsado && (
            <p className="px-3 text-[11px] font-semibold tracking-wider text-crema/45 uppercase">
              Gestión
            </p>
          )}
          <nav
            aria-label="Panel del personal"
            className={cn(
              "flex flex-col gap-1",
              colapsado && "items-center",
            )}
          >
            {itemsPrincipales.map((item) => renderNavLink(item, colapsado))}
            <Separator className="my-2 bg-white/10" />
            {renderNavLink(enlacePublico, colapsado)}
          </nav>
        </div>

        <div
          className={cn(
            "mt-auto border-t border-white/10 pt-4 pb-6",
            colapsado ? "flex flex-col items-center gap-2.5" : "space-y-3 px-1",
          )}
        >
          {colapsado ? (
            <Tooltip>
              <TooltipTrigger asChild>
                <Avatar className="size-9 cursor-default ring-1 ring-ocre/45">
                  <AvatarFallback className="bg-bosque text-xs font-semibold text-crema">
                    {iniciales(sesion.nombre)}
                  </AvatarFallback>
                </Avatar>
              </TooltipTrigger>
              <TooltipContent side="right">
                <p className="font-semibold">{sesion.nombre}</p>
                <p className="text-[11px] text-crema/70">
                  {sesion.rol === "DUENO" ? "Dueño" : "Estilista"} ·{" "}
                  {salon.ciudad}
                </p>
              </TooltipContent>
            </Tooltip>
          ) : (
            <div className="flex min-w-0 items-center gap-3 px-1">
              <Avatar className="size-9 ring-1 ring-ocre/45">
                <AvatarFallback className="bg-bosque text-xs font-semibold text-crema">
                  {iniciales(sesion.nombre)}
                </AvatarFallback>
              </Avatar>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-crema">
                  {sesion.nombre}
                </p>
                <div className="mt-0.5 flex items-center gap-1.5 text-xs text-crema/65">
                  <Badge
                    variant="outline"
                    className="h-4 border-ocre/40 px-1.5 text-[10px] font-medium text-ocre"
                  >
                    {sesion.rol === "DUENO" ? "Dueño" : "Estilista"}
                  </Badge>
                  <span className="truncate">{salon.ciudad}</span>
                </div>
              </div>
            </div>
          )}

          <form action={cerrarSesion} className={colapsado ? "" : "w-full"}>
            {colapsado ? (
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    type="submit"
                    aria-label="Cerrar sesión"
                    className="size-9 rounded-xl text-crema/70 hover:bg-white/10 hover:text-white"
                  >
                    <LogOut className="size-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent side="right">Cerrar sesión</TooltipContent>
              </Tooltip>
            ) : (
              <Button
                variant="ghost"
                type="submit"
                className="h-9 w-full justify-start gap-2 rounded-xl px-3 text-xs text-crema/75 hover:bg-white/10 hover:text-white"
              >
                <LogOut className="size-3.5" /> Cerrar sesión
              </Button>
            )}
          </form>
        </div>
      </aside>
    </TooltipProvider>
  );
}
