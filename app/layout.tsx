import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hope - Memory Care Assistant",
  description: "Voice-first memory care application for dementia and Alzheimer's patients",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
