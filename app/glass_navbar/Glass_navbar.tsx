import { Button } from "@/components/ui/button";
import { CardContent } from "@/components/ui/card";
import { GlassCard } from "@/components/ui/glasscn/glass-card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function GlassNavbar() {
  return (
    <GlassCard
      className="w-full z-10"
      surfaceClassName="fixed top-6 right-16 left-16 rounded-4xl h-15 flex items-center z-10"
    >
      <CardContent className="flex justify-between items-center w-full">
        <h2 className="font-selina text-white text-2xl">
          Espetacular Praia do pulso
        </h2>
        <nav className="flex gap-5">
          <Button variant={"outline"}>Reservar Agora</Button>
          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button variant="ghost" className={"text-white"}>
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
