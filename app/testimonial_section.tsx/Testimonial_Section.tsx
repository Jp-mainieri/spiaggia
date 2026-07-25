import { Star } from "lucide-react";
import AnimatedTestimonials from "./Animated_Testimonials";
import Image from "next/image";

export default function Testimonial_Section() {
  return (
    <div id="testimonial-section" className="h-screen">
      <section
        className="h-2/5 w-full bg-[#ffffff]
      flex justify-center items-center"
      >
        <article className="flex justify-between items-center">
          <div className="flex flex-col justify-center items-center">
            <div className="flex">
              <Image
                src={"/images/rating-ornament.png"}
                alt=""
                width={100}
                height={50}
                className="transform scale-x-[-1]"
              ></Image>
              <h1 className="text-9xl p-6 font-medium font-neue-haas text-center">
                4,98
              </h1>
              <Image
                src={"/images/rating-ornament.png"}
                alt=""
                width={100}
                height={10}
              ></Image>
            </div>
            <h2 className="font-selina text-center text-5xl">
              Preferido no{" "}
              <span className="text-[#FF385C] font-bold uppercase">airbnb</span>
            </h2>
          </div>
        </article>
      </section>
      <section className="bg-[url(/images/vista2-pp.jpg)] bg-top bg-cover bg-fixed w-full h-3/5">
        <AnimatedTestimonials></AnimatedTestimonials>
      </section>
    </div>
  );
}
