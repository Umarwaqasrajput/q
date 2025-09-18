// src/app/layout.tsx
import "./globals.css";
import Link from "next/link";
import { ReactNode } from "react";

export const metadata = {
  title: "Jay Sitaram Project",
  description: "Simple Next.js project",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header>🙏 Jay Sitaram 🙏</header>
        <nav>
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/account">Account</Link>
        </nav>
        {children}
      </body>
    </html>
  );
}
