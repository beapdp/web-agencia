"use client";
import { Reveal } from "./Reveal";

export default function Problem() {
  const points = [
    { text: "No apareces en búsquedas locales cuando alguien te necesita.", dir: "left" },
    { text: "Tu web actual es lenta o simplemente no genera llamadas.", dir: "right" },
    { text: "Estás perdiendo clientes reales frente a tu competencia.", dir: "left" },
  ];

  return (
    <section className="py-24">
      <div className="max-w-4xl mx-auto px-6">
        <Reveal direction="up">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-12 text-center tracking-tight">
            Muchos negocios dependen solo del boca a boca...
          </h2>
        </Reveal>
        
        <div className="space-y-6 max-w-2xl mx-auto">
          {points.map((point, index) => (
            <Reveal key={index} direction={point.dir as "left" | "right"} delay={index * 0.1}>
              <div className="group flex items-center gap-4 p-6 bg-white/5 border border-white/10 rounded-2xl hover:border-blue-500/50 transition-all duration-300 backdrop-blur-sm">
                <span className="text-red-500 font-bold group-hover:scale-125 transition-transform text-xl">✕</span>
                <p className="text-slate-300 font-medium text-lg">{point.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}