import type { Metadata } from "next";
import { Toaster } from 'sonner'
import "./globals.css";

export const metadata: Metadata = {
  title: "Front page",
  description: "App fullstack",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
    >
      <body className="min-h-full flex flex-col">
        {children}
        
        <Toaster position={'top-right'} expand={true} />
      </body>
    </html>
  );
}
