import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Job Tracker Dashboard — Lucas Facundo Palacios",
  description:
    "Dashboard interactivo de seguimiento de búsqueda laboral para perfiles Tech y Gastronomía. Visualiza postulaciones, entrevistas y ofertas en tiempo real.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
