"use client";
import Image from "next/image";

const aboutText = [
  "A casa fica no Condomínio Praia do Pulso, tem segurança 24 horas passando por todo condomínio. \nA praia é muito tranquila, e o é mar calmo. O condomínio tem poucas casas e é muito arborizado. Para chegar até a praia vc pode ir caminhando por uma trilha de 30 metros que intercala rampas e degraus que em 5 min vc chega na praia ou de carro que em 3 min vc está com o pé na areia. Temos cadeiras de praia disponíveis para os hóspedes. Além disso a praia tem quadra de vôlei e quadra beach tênis.",
  "A casa é cercada pela mata atlântica e pelo mar, logo pela manhã vc é agraciado com um nascer do sol imperdível.\nEm todos os ambientes da casa a brisa marinha paira pelo ar e nos convida ao relaxamento e a brindes por estar num lugar maravilhoso.\nTem características residencial e familiar, um espaço aberto, equipado e perfeito para curtir junto com os seus amigos e familia.`",
  "Cada quarto é equipado com armários, tomadas, travesseiros, lençóis, toalhas, e banheiros, cada banheiro é completo e o chuveiro é forte e aquecido.\nNa parte externa tem uma churrasqueira, ducha e a piscina da casa é aquecida, a água é ionizada, a limpeza é feita 2 vezes por semana.\nA cozinha é completa com utensilhos, talheres, pratos, copos, panelas, forno a gás e elétrico Oster, fogão de 5 bocas, sanduicheira, máquina de café Nespresso, liquidificador, filtro de água Palmero com refil sempre em dia, airfryer e 2 geladeiras.\nNa casa tem lavanderia com máquina de lavar, secar, ferro de passar roupas e ainda mais 1 freezer.",
  "Os hóspedes podem usar todos os espaços públicos que o condomínio possui, bem como, 2 quadras de areia, uma de beach tênis e outra de volei/futebol de praia e uma ducha em cada ponta da praia",
];
const aboutImage: string[] = [
  "/images/sunrise-pp.jpg",
  "/images/vista2-pp.jpg",
  "/images/pool-pp.jpeg",
  "/images/grass-beach.jpg",
];

export default function AboutSection() {
  return (
    <section className="bg-white w-full h-screen py-24 px-16 flex flex-col">
      <h1 className="text-6xl font-selina mb-5">Sobre a casa</h1>
      <article className="flex gap-10 flex-1">
        <div className="flex-1 self-center p-10 h-fit rounded-3xl">
          <p className="text-justify text-lg first-letter:text-4xl first-letter:font-selina">
            {aboutText[0]}
          </p>
        </div>

        <div className="flex-1 relative rounded-2xl overflow-hidden shadow border border-gray-300">
          <Image
            src={aboutImage[0]}
            alt="Sobre a casa"
            fill
            className="object-cover"
          />
        </div>
      </article>
    </section>
  );
}
