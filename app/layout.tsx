import "./globals.css";
import type { ReactNode } from "react";

export const metadata = { title: "Jacking into 2027", description: "Cyber New Year countdown" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
