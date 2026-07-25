"use client";

import { Button } from "@/components/ui/button";
import { CardContent } from "@/components/ui/card";
import { GlassCard } from "@/components/ui/glasscn/glass-card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useEffect, useState } from "react";

export default function GlassNavbar() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const targets = ["about-section", "testimonial-section"]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const visibility = new Map<Element, boolean>();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visibility.set(entry.target, entry.isIntersecting);
        });
        setDark([...visibility.values()].some(Boolean));
      },
      { threshold: 0.2 }
    );

    targets.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <GlassCard
      className="w-full z-10"
      surfaceClassName="fixed top-6 right-16 left-16 rounded-4xl h-15 flex items-center z-10"
    >
      <CardContent className="flex justify-between items-center w-full">
        <h2
          className={`font-selina text-2xl transition-colors ${
            dark ? "text-black" : "text-white"
          }`}
        >
          Espetacular Praia do pulso
        </h2>
        <nav className="flex gap-5">
          <Button variant={"outline"}>Reservar Agora</Button>
          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button
                  variant="ghost"
                  className={`transition-colors ${
                    dark ? "text-black" : "text-white"
                  }`}
                >
                  Menu
                </Button>
              }
            />
            <DropdownMenuContent>
              <DropdownMenuItem>Sobre a casa</DropdownMenuItem>
              <DropdownMenuItem>Avaliações</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </nav>
      </CardContent>
    </GlassCard>
  );
}
