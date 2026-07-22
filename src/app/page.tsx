import { Bodoni_Moda } from "next/font/google";

const bodoniModa = Bodoni_Moda({ subsets: ["latin"] });

export default function Home() {
  return (
    <main>
      <section className="bg-[url(/images/vista-pp.jpeg)] bg-cover bg-center w-full h-screen">
        <div className="backdrop-blur-xs backdrop-brightness-40 w-full h-screen px-16 text-white">
          <div className="absolute bg-[#00000090] h-15 justify-center items-center flex">
            {
              // top bar com liquid glass (shadcn UI)
            }
            <nav>
              <button>menu</button>
            </nav>
          </div>
          <div className="flex flex-col justify-end pb-22 w-full h-screen">
            <div className="flex flex-row">
              <div>
                <h1 className={` text-6xl w-2/3 ${bodoniModa.className}`}>
                  Tranquilidade, praia e natureza para relaxar
                </h1>
                <h2 className=" text-xl pl-8 pt-2 ">Praia do Pulso</h2>
              </div>
              <div className="flex flex-col gap-10 pr-12">
                <p className="w-65">
                  Paraíso calmo e isolado no meio da natureza com uma vista
                  inesquecível
                </p>
                <button className="bg-white text-black py-2 px-4 rounded-2xl w-fit">
                  Reserve sua estadia
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="h-100 w-full bg-[#efe3b7]"></section>
      <section className="bg-[#002d55] bg-cover bg-center w-full h-screen"></section>
    </main>
  );
}
