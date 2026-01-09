import type { ReactNode } from "react";

export const metadata = {
  title: "WhatsApp Webhook",
  description: "Minimal Next.js webhook receiver for WhatsApp Cloud API"
};

export default function RootLayout({
  children
}: {
  children: ReactNode;
}) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
