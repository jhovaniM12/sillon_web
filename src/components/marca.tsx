import Image from "next/image";
import { cn } from "@/lib/utils";

type MarcaProps = {
  /** "isotipo" muestra solo el emblema circular; "compacta" agrega el nombre; "completa" incluye el subtítulo. */
  variante?: "isotipo" | "compacta" | "completa";
  /** Tema visual según el fondo donde se ubique. */
  tema?: "oscuro" | "claro";
  /** Tamaño del emblema circular. */
  tamano?: "sm" | "md" | "lg";
  className?: string;
};

const dimensiones = {
  sm: { box: "size-9", px: 72, titulo: "text-xl", subtitulo: "text-[10px]" },
  md: { box: "size-11", px: 88, titulo: "text-2xl", subtitulo: "text-[11px]" },
  lg: { box: "size-14", px: 112, titulo: "text-3xl", subtitulo: "text-xs" },
};

export function MarcaSillon({
  variante = "compacta",
  tema = "oscuro",
  tamano = "sm",
  className,
}: MarcaProps) {
  const dim = dimensiones[tamano];

  return (
    <div className={cn("inline-flex items-center gap-2.5", className)}>
      <span
        className={cn(
          "relative shrink-0 overflow-hidden rounded-full bg-[#fbf8f1] shadow-xs ring-1 transition-transform duration-200",
          tema === "oscuro" ? "ring-ocre/60" : "ring-bosque/25",
          dim.box,
        )}
      >
        <Image
          src="/image.png"
          alt="Logo de Sillón"
          width={dim.px}
          height={dim.px}
          priority
          className="size-full scale-[1.52] object-cover select-none"
        />
      </span>

      {variante !== "isotipo" && (
        <span
          className={cn(
            "block font-marca leading-none font-bold tracking-tight",
            dim.titulo,
            tema === "oscuro" ? "text-crema" : "text-bosque",
          )}
        >
          Sillón
        </span>
      )}
    </div>
  );
}
