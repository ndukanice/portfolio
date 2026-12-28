import type { Metadata } from "next";
import { Bricolage_Grotesque, Schibsted_Grotesk } from "next/font/google";
import { me } from "@/data";
import "./globals.css";

const body = Schibsted_Grotesk({ variable: "--font-main", subsets: ["latin"] });
const heading = Bricolage_Grotesque({ variable: "--font-heading", subsets: ["latin"] });

export const metadata: Metadata = {
  title: `${me.name}, ${me.role}`,
  description: "Software engineer, AI engineer and data scientist in Lagos with over ten years in customer support and sales. Projects, experience and CV.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // Browser extensions often add attributes here before React loads.
    <html lang="en" className={`${body.variable} ${heading.variable}`} suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
