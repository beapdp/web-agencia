"use client";
import { Reveal } from "./Reveal";

export default function Solution() {
  const steps = [
    { 
      title: "Análisis", 
      desc: "Detectamos dónde están tus clientes realmente y qué busca tu competencia." 
    },
    { 
      title: "Creación", 
      desc: "Web optimizada para SEO local, ultra rápida y diseñada para vender." 
    },
    { 
      title: "Visibilidad", 
      desc: "Apareces en los primeros puestos de Google cuando alguien busca tu servicio." 
    },
  ];

  return (
    <section className="py-24">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <Reveal direction="up">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-20 tracking-tight">
            Nuestro método
          </h2>
        </Reveal>
        
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <Reveal key={index} direction="up" delay={index * 0.2}>
              <div className="relative p-8 rounded-3xl bg-gradient-to-b from-white/10 to-transparent border border-white/10 hover:border-blue-500/30 transition-all group text-left">
                <span className="text-blue-500 font-black text-2xl mb-4 block group-hover:scale-110 transition-transform">
                  0{index + 1}
                </span>
                <h3 className="text-xl font-bold text-white mb-4">
                  {step.title}
                </h3>
                <p className="text-slate-400 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}