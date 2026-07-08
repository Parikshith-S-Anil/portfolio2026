import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import type { PropsWithChildren } from "react";

import { Footer } from "@/components/main/footer";
import { Navbar } from "@/components/main/navbar";
import { StarsCanvas } from "@/components/main/star-background";
import { getPortfolioData } from "@/lib/data";
import { cn } from "@/lib/utils";

import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const viewport: Viewport = {
  themeColor: "#030014",
};

export async function generateMetadata(): Promise<Metadata> {
  const data = getPortfolioData();
  return {
    title: `${data.personal.name} | Space Portfolio`,
    description: data.personal.objective,
    keywords: [
      "dotnet",
      "c#",
      "fullstack",
      "developer",
      "space-portfolio",
      "portfolio",
      "react",
      "nextjs",
      "typescript",
    ],
    authors: {
      name: data.personal.name,
      url: data.personal.linkedin,
    },
  };
}

export default function RootLayout({ children }: PropsWithChildren) {
  const data = getPortfolioData();

  return (
    <html lang="en">
      <body
        className={cn(
          "bg-[#030014] overflow-y-scroll overflow-x-hidden",
          inter.className
        )}
      >
        <StarsCanvas />
        <Navbar personal={data.personal} />
        {children}
        <Footer personal={data.personal} />
      </body>
    </html>
  );
}

