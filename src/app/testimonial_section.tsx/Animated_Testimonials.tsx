"use client";

import React from "react";
import { motion } from "framer-motion";
import RateComponent from "./Rate_Component";
import { Rating } from "./Rate_Component";

const ratings: Rating[] = [
  {
    avatar: "/images/avatars/3d6b406b-5422-40f3-b4e7-791825c67a08.jpeg.avif",
    name: "Bruno",
    stars: 5,
    message:
      "Tudo correspondeu exatamente ao que estávamos buscando. O condomínio é discreto e a praia é maravilhosa, muito bem cuidada e extremamente tranquila. A casa atendeu super bem: eletrodomésticos funcionais, ar-condicionado nos quartos, água quente nos banhos e uma piscina excelente, com água climatizada. A vista também nos surpreendeu positivamente. Voltaria mil vezes só para curtir a Praia do Pulso, que é simplesmente perfeita. A Aline nos deu todas as dicas e nos ajudou bastante durante a estadia sem palavras!",
    period: "dezembro de 2025",
  },
  {
    avatar: "/images/avatars/f31ae45e-3f55-42b5-9a7a-9edbd04aa7d2.jpg.avif",
    name: "Pedro Henrique",
    stars: 5,
    message:
      "Casa lindissima, de carro rapidinho chega na praia, a praia é sensacional para quem gosta de descansar, calmaria, ondas baixinhas, um paraiso... pra quem prefere quiosque, tem tambem a opção de ir na praia da caçandoca, de carro fica a uns 10 min. Contratamos a cozinheira indicada pela Aline, valeu cada centavo, todos os dias tinhamos café, almoço, petiscos, arrumação dos quartos, vale muito a pena. A Aline ajudou em tudo que precisamos, indicou contatos de peixaria, pizzaria, e outros estabelecimentos que pedimos por delivery, todos maravilhosos. Voltaremos em breve.",
    period: "dezembro de 2025",
  },
  {
    avatar: "/images/avatars/ff2ef70f-b9a3-42e2-9b5a-39e8e1bef905.jpg.avif",
    name: "Jaqueline",
    stars: 5,
    message:
      "Amamos a casa do pulso, lugar maravilhoso, a casa corresponde ao anuncio, digo que é ainda mais bonita pessoalmente; ficamos muito bem acomodados e estava tudo limpo e cheiroso. A Aline responde rápido e deu ótimas dicas, a praia do condominio é bem tranquila bom para andar de caiaque; e a piscina é quentinha. Nossa familia passou ótimos dias, pretendemos voltar!",
    period: "dezembro de 2023",
  },
  {
    avatar: "/images/avatars/c905d92b-3cbb-45be-bdc8-acb01dd28f9a.jpg.avif",
    name: "Leonardo Cezar",
    stars: 5,
    message:
      "A casa é super confortável, tem tudo que precisa pra uma boa estadia e a localização é incrível. O ponto alto é com certeza a praia que é super calma e com um ótimo espaço de gramado.",
    period: "abril de 2025",
  },
  {
    avatar: "/images/avatars/2b7bfc8f-d56d-48ff-a8ab-c7ccd8555bbd.jpg.avif",
    name: "Bettine",
    stars: 5,
    message: "Tudo bem, foi tudo ótimo e facil.",
    period: "outubro de 2023",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.5 } },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export default function AnimatedTestimonials() {
  return (
    <motion.div
      className="backdrop-blur-[2px] backdrop-brightness-80 w-full h-full grid grid-cols-4 grid-rows-2 p-16 gap-5"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      <motion.div variants={cardVariants} className="row-span-2 h-full">
        <RateComponent rating={ratings[0]} className="h-full"></RateComponent>
      </motion.div>
      <motion.div variants={cardVariants} className="row-span-2 h-full">
        <RateComponent rating={ratings[1]} className="h-full"></RateComponent>
      </motion.div>
      <motion.div variants={cardVariants} className="row-span-2 h-full">
        <RateComponent rating={ratings[2]} className="h-full"></RateComponent>
      </motion.div>
      <motion.div variants={cardVariants} className="h-full">
        <RateComponent rating={ratings[3]} className="h-full"></RateComponent>
      </motion.div>
      <motion.div variants={cardVariants} className="h-full">
        <RateComponent rating={ratings[4]} className="h-full"></RateComponent>
      </motion.div>
    </motion.div>
  );
}
