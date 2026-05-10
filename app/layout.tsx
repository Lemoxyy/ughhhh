import type { Metadata } from "next";
import "./globals.css";
import "animate.css";

export const metadata: Metadata = {
  title: "DAV Core - Anonymous Confessions",
  description: "Share your confessions anonymously and connect with others",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 min-h-screen">
        {children}
      </body>
    </html>
  );
}
