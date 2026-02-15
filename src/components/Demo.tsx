"use client";
import { Reveal } from "./Reveal";
import { CONTACT_INFO } from "@/constants/links";

export default function Demo() {
  return (
    <section id="demo-section" className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-5 gap-12 items-center">
          
          {/* Columna de Texto (Copywriting original) */}
          <div className="lg:col-span-2">
            <Reveal direction="left">
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 tracking-tight">
                No imagines tu web. <br />
                <span className="text-blue-500">Mírala tú mismo.</span>
              </h2>
              <p className="text-slate-400 text-lg mb-8 leading-relaxed">
                Diseñamos interfaces que no solo son estéticas, sino que están estructuradas para que el usuario pulse el botón de llamar.
              </p>
              
              <ul className="space-y-4 text-slate-300 mb-10">
                <li className="flex items-center gap-3">
                  <span className="text-blue-500 font-bold">✓</span> SEO Local: Aparece en tu ciudad.
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-blue-500 font-bold">✓</span> Velocidad de carga &lt; 1s.
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-blue-500 font-bold">✓</span> Optimizado para móviles.
                </li>
              </ul>

              <button 
                onClick={() => window.open(CONTACT_INFO.whatsapp, '_blank')}
                className="px-8 py-4 bg-blue-600/20 hover:bg-blue-600/40 text-blue-400 border border-blue-500/30 rounded-xl transition-all cursor-pointer font-bold uppercase tracking-widest text-xs"
              >
                Quiero una web así
              </button>
            </Reveal>
          </div>

          {/* Interfaz de la Web Demo (Diseño Detallado) */}
          <div className="lg:col-span-3 relative group">
            <Reveal direction="right">
              <div className="rounded-3xl overflow-hidden border border-white/10 shadow-[0_0_80px_-20px_rgba(37,99,235,0.3)] bg-[#050810]">
                
                {/* Cabecera del Navegador */}
                <div className="bg-white/5 px-6 py-4 flex items-center justify-between border-b border-white/10">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500/40" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/40" />
                    <div className="w-3 h-3 rounded-full bg-green-500/40" />
                  </div>
                  <div className="bg-white/5 rounded-full px-4 py-1 text-[9px] text-slate-500 tracking-wide font-mono">
                    reformas-garcia.es
                  </div>
                </div>

                {/* --- INTERIOR DE LA WEB DEMO (REALISTA) --- */}
                <div className="bg-slate-950 text-white font-sans overflow-hidden">
                  
                  {/* Header de la Demo */}
                  <nav className="flex justify-between items-center px-6 py-4 border-b border-white/5">
                    <div className="font-black text-lg tracking-tighter italic">GARCIA<span className="text-blue-500">.</span></div>
                    <div className="hidden md:flex gap-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                      <span>Proyectos</span>
                      <span>Servicios</span>
                      <span className="text-white">Contacto</span>
                    </div>
                  </nav>

                  {/* Hero de la Demo */}
                  <div className="p-8 bg-[radial-gradient(circle_at_top_right,rgba(37,99,235,0.15),transparent)]">
                    <div className="flex items-center gap-2 mb-4">
                      <div className="flex text-yellow-500 text-[8px]">★★★★★</div>
                      <span className="text-[8px] text-slate-500 font-bold uppercase tracking-[0.2em]">Empresa Líder en Valencia</span>
                    </div>
                    
                    <h3 className="text-2xl md:text-3xl font-black mb-4 leading-tight italic">
                      Reformas Integrales <br /> 
                      que <span className="text-blue-500">revalorizan</span> tu hogar.
                    </h3>
                    
                    <p className="text-[11px] text-slate-400 mb-6 max-w-[280px] leading-relaxed">
                      Especialistas en cocinas, baños y reformas llave en mano con acabados de alta gama.
                    </p>

                    <div className="flex gap-3 mb-8">
                       <div className="h-10 px-4 bg-blue-600 rounded-lg flex items-center justify-center text-[10px] font-bold shadow-lg shadow-blue-900/40">
                          PRESUPUESTO GRATIS
                       </div>
                       <div className="h-10 px-4 border border-white/10 rounded-lg flex items-center justify-center text-[10px] font-bold text-slate-400">
                          VER TRABAJOS
                       </div>
                    </div>

                    {/* Sección de "Servicios" dentro de la Demo */}
                    <div className="grid grid-cols-3 gap-3">
                      <div className="p-3 bg-white/5 rounded-xl border border-white/10">
                        <div className="text-blue-500 mb-2">🍳</div>
                        <p className="text-[8px] font-bold">Cocinas</p>
                      </div>
                      <div className="p-3 bg-white/5 rounded-xl border border-white/10">
                        <div className="text-blue-500 mb-2">🛁</div>
                        <p className="text-[8px] font-bold">Baños</p>
                      </div>
                      <div className="p-3 bg-white/5 rounded-xl border border-white/10">
                        <div className="text-blue-500 mb-2">🏡</div>
                        <p className="text-[8px] font-bold">Viviendas</p>
                      </div>
                    </div>
                  </div>

                  {/* Footer de la Demo (Confianza) */}
                  <div className="px-8 py-4 bg-white/5 border-t border-white/5 flex justify-between items-center">
                    <span className="text-[8px] text-slate-500">© 2026 Reformas García SL</span>
                    <div className="flex gap-2">
                       <div className="w-2 h-2 rounded-full bg-blue-500/20" />
                       <div className="w-2 h-2 rounded-full bg-blue-500/20" />
                    </div>
                  </div>
                </div>
                {/* --- FIN INTERIOR REALISTA --- */}

              </div>

              {/* Elementos flotantes de rendimiento */}
              <div className="absolute -top-6 -right-6 p-4 bg-slate-900/80 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl hidden md:block">
                 <p className="text-[9px] text-blue-400 font-black uppercase tracking-widest mb-1">Rendimiento</p>
                 <div className="flex items-end gap-1">
                   <p className="text-2xl text-white font-bold italic leading-none">99</p>
                   <p className="text-[10px] text-green-500 font-bold mb-1">Score</p>
                 </div>
              </div>
            </Reveal>
            
            {/* Luz de fondo sutil */}
            <div className="absolute inset-0 bg-blue-500/10 blur-[120px] -z-10" />
          </div>

        </div>
      </div>
    </section>
  );
}