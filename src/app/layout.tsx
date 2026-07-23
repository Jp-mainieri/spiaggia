import "./globals.css";
import { Inter } from "next/font/google";
import { cn } from "@/lib/utils";
import { selina, neueHaasGrotesk } from "@/lib/fonts";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata = {
  title: "Meu App",
  description: "Criado do zero",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="pt-BR"
      className={cn(
        "font-sans",
        inter.variable,
        selina.variable,
        neueHaasGrotesk.variable
      )}
    >
      <body className="bg-[#002d55]">{children}</body>
    </html>
  );
}
