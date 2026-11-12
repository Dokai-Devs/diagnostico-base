import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = { title: "Diagnóstico · DokaiDevs" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <header className="barra">
          <span className="marca">Diagnóstico</span>
          <nav aria-label="Secciones">
            <Link href="/">Clientes</Link>
            <Link href="/proyectos">Proyectos</Link>
          </nav>
        </header>
        <main className="contenido">{children}</main>
      </body>
    </html>
  );
}
