import type { Metadata } from "next";
import { Prompt } from "next/font/google";
import "./globals.css";

const prompt = Prompt({
  subsets: ["latin"],
  weight: ["100", "200", "300","400", "500", "600", "700", "800", "900"],
});


export const metadata: Metadata = {
  title: "American Share App By Boxers",
  description: "Website for Calculator and Share App",
  keywords: ["American Share App", "Boxers", "Calculator", "Share App"],
  authors: [{ name: "Chanachai Pansarakam", url: "https://github.com/boxersjb" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${prompt.className}`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
