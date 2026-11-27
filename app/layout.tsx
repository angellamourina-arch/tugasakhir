
import type { ReactNode } from "react";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BankFlow - Digital Banking",
  description: "Website simulasi mobile banking",
};

type RootLayoutProps = {
  children: ReactNode;
};

export default function RootLayout({
  children,
}: RootLayoutProps) {
  return (
    <html lang="id">
      <body>
        {children}
      </body>
    </html>
  );
}


