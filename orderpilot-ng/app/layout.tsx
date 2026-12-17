import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ORDERPILOT NG — Run your business with clarity",
  description: "Orders, inventory, customers and sales in one simple workspace for Nigerian small businesses."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
