"use client";
import { Reveal } from "./Reveal";
import { CONTACT_INFO } from "@/constants/links";

export default function CTA() {
  return (
    <section className="py-32 px-6">
      <Reveal direction="up">
        <div className="max-w-6xl mx-auto relative rounded-[2rem] overflow-hidden bg-slate-950 border border-white/5">
          
          {/* Fondo con el mismo degradado sutil del Hero */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(37,99,235,0.05)_0%,rgba(0,0,0,0)_100%)]" />

          <div className="relative z-10 p-12 md:p-24 text-center">
            {/* H2 con el estilo exacto del H1 del Hero */}
            <h2 className="text-5xl md:text-7xl font-extrabold tracking-tighter text-white mb-8 leading-none">
              ¿Listo para dominar <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-cyan-400">
                tu mercado local?
              </span>
            </h2>
            
            <p className="text-slate-400 text-xl md:text-2xl mb-12 max-w-2xl mx-auto font-light leading-relaxed">
              Analizamos tu caso sin compromiso. Solo aceptamos un cliente por zona y sector para garantizar resultados.
            </p>
            
            <div className="flex flex-col items-center gap-8">
              <button 
                onClick={() => window.open(CONTACT_INFO.whatsapp, '_blank')}
                className="px-12 py-6 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xl transition-all hover:scale-105 shadow-[0_0_40px_-10px_rgba(37,99,235,0.5)] cursor-pointer"
              >
                Solicitar propuesta gratuita
              </button>
              
              <div className="flex items-center gap-3 py-2 px-4 bg-white/5 rounded-full border border-white/10">
                <span className="flex h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                <p className="text-slate-400 text-[10px] uppercase tracking-[0.3em] font-black">
                  Respuesta en menos de 2 horas
                </p>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}