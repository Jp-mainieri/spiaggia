"use client";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import Image from "next/image";
import { useRef, useState } from "react";

const aboutText = [
  "A casa é cercada pela mata atlântica e pelo mar, logo pela manhã vc é agraciado com um nascer do sol imperdível. Em todos os ambientes da casa a brisa marinha paira pelo ar e nos convida ao relaxamento e a brindes por estar num lugar maravilhoso. A casa tem características residencial e familiar, um espaço aberto, equipado e perfeito para curtir junto com os seus amigos e familiares.",
  "Cada quarto é equipado com armários, tomadas, travesseiros, lençóis, toalhas e um banheiro. Cada banheiro é completo e o chuveiro é forte e aquecido. Na parte externa tem uma churrasqueira, ducha e a piscina, que é aquecida, a água é ionizada e a limpeza é feita 2 vezes por semana. A cozinha é completa com utensilhos, forno a gás e elétrico Oster, fogão de 5 bocas, sanduicheira, máquina de café Nespresso, liquidificador, filtro de água Palmero com refil sempre em dia, airfryer e 2 geladeiras. Também disponibilizamos lavanderia com máquina de lavar, secar, ferro de passar roupas e mais 1 freezer.",
  "A casa fica no Condomínio Praia do Pulso. O condomínio tem poucas casas, é muito arborizado e tem seguranças 24 horas em ronda. A praia é muito tranquila, e o é mar calmo. Disponibilizamos cadeiras de praia para os hóspedes e a praia tem quadra de vôlei, quadra de beach tênis e duchas. Para chegar até a praia você pode ir caminhando por uma trilha de 30 metros que intercala rampas e degraus e demora cerca de 5 minutos, ou de carro que em 2 min você está com o pé na areia.",
];
const aboutImage: string[] = [
  "/images/frente-pp.jpg",
  "/images/pool-pp.jpeg",
  "/images/sunrise-pp.jpg",
];

export default function AboutSection() {
  const [index, setIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef });

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    const i = Math.floor(progress * aboutText.length);
    setIndex(Math.min(i, aboutText.length - 1));
  });

  return (
    <div id="about-section" className="h-[300vh]" ref={containerRef}>
      <section className="bg-white w-full h-screen sticky top-0 py-24 px-16 flex flex-col">
        <h1 className="text-6xl font-selina mb-5">Sobre a casa</h1>
        <article className="flex gap-10 flex-1">
          <div className="flex-1 self-center p-10 h-fit rounded-3xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <p className="text-justify text-lg first-letter:text-4xl first-letter:font-selina">
                  {aboutText[index]}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="flex-1 relative rounded-2xl overflow-hidden shadow border border-gray-300">
            {aboutImage.map((src, i) => (
              <motion.div
                key={src}
                className="absolute inset-0"
                initial={false}
                animate={{ opacity: index === i ? 1 : 0 }}
                transition={{ duration: 0.4 }}
              >
                <Image
                  src={src}
                  alt="Sobre a casa"
                  fill
                  priority={i === 0}
                  className="object-cover"
                />
              </motion.div>
            ))}
          </div>
        </article>
      </section>
    </div>
  );
}
