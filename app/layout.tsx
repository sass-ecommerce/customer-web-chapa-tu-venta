import type { Metadata } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";
import AmplifyProvider from "@/components/amplify-provider";
import { QueryProvider } from "@/components/providers/query-provider";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

// Lo heredan todas las tiendas, así que no lleva la marca de la plataforma: su
// título está en la landing, app/(root)/page.tsx.
export const metadata: Metadata = {
  title: "Tienda online",
  description: "Tu tienda online favorita",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${dmSans.variable} ${playfair.variable}`}>
      <body className="font-body antialiased">
        <QueryProvider>
          <AmplifyProvider>{children}</AmplifyProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
