import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Catatan Tabungan",
  description: "Aplikasi pencatatan tabungan sederhana — kelola uang Andini Zakira dan Abid Mustaghfirin dengan mudah.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="h-full">
      <body className="min-h-full flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <footer className="footer">
          © {new Date().getFullYear()} Catatan Tabungan — Dibuat dengan ❤️
        </footer>
      </body>
    </html>
  );
}
