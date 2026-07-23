import { CardContent } from "@/src/ui/card";
import { GlassCard } from "@/src/ui/glasscn/glass-card";
import { Button } from "@/src/ui/button";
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
} from "@/src/ui/dropdown-menu";

export default function HeroSection() {
  return (
    <section className="bg-[url(/images/2p-pp.jpeg)] bg-cover bg-fixed bg-center w-full h-screen font-neue-haas font-medium">
      <div className=" backdrop-brightness-65 backdrop-blur-[1px] w-full h-screen px-16 text-white">
        <div className="flex flex-col justify-end pb-30 w-full h-screen">
          <div className="flex flex-row">
            <div>
              <h1 className={` text-7xl w-2/3 font-selina`}>
                Tranquilidade, praia e natureza para relaxar
              </h1>
            </div>
            <div className="flex flex-col gap-6 pr-20 justify-end items-start">
              <p className="w-65">
                Paraíso calmo e isolado no meio da natureza com uma vista
                inesquecível
              </p>
              <Button className="bg-white text-black hover:bg-white/80 w-fit">
                Reserve sua estadia
              </Button>
            </div>
          </div>
        </div>
      </div>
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
              </DropdownMenuContent>
            </DropdownMenu>
          </nav>
        </CardContent>
      </GlassCard>
    </section>
  );
}
