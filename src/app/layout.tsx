import type { Metadata } from "next";
import { StoreProvider } from "@/app/StoreProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Artisan Kiln | Ceramic Tile Order Form",
  description: "Interactive responsive tile order form for The Artisan Kiln"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}
