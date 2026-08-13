import type { Metadata } from "next";
import { Schibsted_Grotesk, Petrona } from "next/font/google";
import "./globals.css";
import Marco from "@/components/Marco";

const sans = Schibsted_Grotesk({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const serif = Petrona({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-serif", display: "swap" });

export const metadata: Metadata = {
  title: "Vega Turia · agencia inmobiliaria en Valencia",
  description:
    "Vendemos vivienda en Ruzafa, El Carmen, Benimaclet y Cabanyal con precio de salida calculado, no inflado. Media de 41 días en mercado.",
  openGraph: {
    title: "Vega Turia · agencia inmobiliaria",
    description: "Valencia. 41 días de media en mercado y el 96,4 % del precio de salida.",
    type: "website"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${sans.variable} ${serif.variable}`}>
      <body className="font-sans antialiased">
        <Marco>{children}</Marco>
      </body>
    </html>
  );
}
