import type React from "react";
import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "NutritionConnect - Find the Right Nutrition Support Near You",
  description:
    "Connect with certified nutritionists, wellness coaches, and health clinics in your area.",
};
import {Providers} from "./providers";
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body suppressHydrationWarning={true}><Providers>
          {children}
        </Providers></body>
    </html>
  );
}
