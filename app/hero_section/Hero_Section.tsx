import { Button } from "@/components/ui/button";
import GlassNavbar from "../glass_navbar/Glass_navbar";

export default function HeroSection() {
  return (
    <section
      id="hero-section"
      className="bg-[url(/images/vista3-pp.jpeg)] bg-center bg-cover bg-fixed w-full h-[120vh] font-neue-haas font-medium"
    >
      <div className="sticky top-0 backdrop-brightness-70 w-full h-screen px-16 text-white">
        <div className="flex flex-col justify-center items-center pt-50 pb-20 w-full h-screen">
          <div className="flex flex-col w-full h-full justify-between items-center">
            <div>
              <h1
                className={` text-6xl font-selina text-shadow-lg text-center`}
              >
                Tranquilidade, praia e natureza para relaxar
              </h1>
            </div>
            <div className="flex flex-col gap-2 justify-end items-start">
              <p className="w-65 text-shadow-lg text-justify">
                Paraíso calmo e isolado no meio da natureza com uma vista
                inesquecível
              </p>
              <Button className="bg-white text-black hover:bg-white/80 w-full">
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
