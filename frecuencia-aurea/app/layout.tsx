import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";
import { BRAND } from "@/lib/brand";

// UTMify — Pixel ID DESTE funil.
// ⚠️ Ainda não criado. Crie o pixel na UTMify e cole o ID aqui:
// enquanto estiver vazio, o pixel NÃO dispara (a captura de UTMs segue ativa).
const UTMIFY_PIXEL_ID = "";

export const metadata: Metadata = {
  title: `${BRAND} — Test de Vibración`,
  description: `Descubre qué bloquea tu ${BRAND} — y el ritual de 10 minutos que lo cambia todo.`,
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600&family=Poppins:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />

        {/* UTMify — captura e propaga as UTMs (atribuição) */}
        <script
          src="https://cdn.utmify.com.br/scripts/utms/latest.js"
          data-utmify-prevent-subids=""
          async
          defer
        />

      </head>
      <body>
        {children}


        {/* UTMify Pixel — só dispara quando o Pixel ID estiver preenchido */}
        {UTMIFY_PIXEL_ID ? (
          <Script id="utmify-pixel" strategy="afterInteractive">
            {`
            window.pixelId = "${UTMIFY_PIXEL_ID}";
            var a = document.createElement("script");
            a.setAttribute("async", "");
            a.setAttribute("defer", "");
            a.setAttribute("src", "https://cdn.utmify.com.br/scripts/pixel/pixel.js");
            document.head.appendChild(a);
          `}
          </Script>
        ) : null}
      </body>
    </html>
  );
}
