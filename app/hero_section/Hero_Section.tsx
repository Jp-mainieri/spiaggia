import { Button } from "@/components/ui/button";
import GlassNavbar from "../glass_navbar/Glass_navbar";

export default function HeroSection() {
  return (
    <section className="bg-[url(/images/vista2-pp.jpg)] bg-cover bg-top bg-fixed w-full h-screen font-neue-haas font-medium">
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
      <GlassNavbar></GlassNavbar>
    </section>
  );
}
