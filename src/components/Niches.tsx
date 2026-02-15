"use client";
import { Reveal } from "./Reveal";

export default function Niches() {
  const niches = [
    { title: "Reformas", icon: "🏠", desc: "Empresas de construcción y reformas integrales." },
    { title: "Clínicas", icon: "🦷", desc: "Dentistas, fisioterapeutas y centros de salud." },
    { title: "Abogados", icon: "⚖️", desc: "Despachos que necesitan leads de alta calidad." },
    { title: "Servicios", icon: "🛠️", desc: "Instaladores, fontaneros y técnicos especializados." },
  ];

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <Reveal direction="up">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 tracking-tight">
              Especializados en negocios de alto valor
            </h2>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              No trabajamos con todo el mundo. Nos enfocamos en sectores donde un nuevo cliente supone un impacto real en la facturación.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {niches.map((nicho, index) => (
            <Reveal key={index} direction="up" delay={index * 0.1}>
              <div className="group p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-blue-500/40 hover:bg-white/10 transition-all duration-500 h-full">
                <div className="text-4xl mb-6 group-hover:scale-110 transition-transform duration-300">
                  {nicho.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{nicho.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  {nicho.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal direction="up" delay={0.4}>
          <p className="mt-12 text-center text-slate-500 italic text-sm">
            ¿Tu sector no está en la lista? Si ofreces un servicio local de valor, podemos ayudarte.
          </p>
        </Reveal>
      </div>
    </section>
  );
}