import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "@fontsource/playfair/latin-700.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sillón",
  description: "Reservas y agenda de tu salón.",
  icons: { icon: "/sillon.svg" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className="antialiased">
      <body>{children}</body>
    </html>
  );
}
