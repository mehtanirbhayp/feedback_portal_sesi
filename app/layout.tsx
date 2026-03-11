import type { Metadata } from "next";
import "./globals.css";
import SessionGuard from "@/components/SessionGuard";

export const metadata: Metadata = {
  title: "SESI Internal Portal",
  description: "Anonymous feedback portal for SESI VIT",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white font-sans text-gray-900">
        <SessionGuard>{children}</SessionGuard>
      </body>
    </html>
  );
}
