"use client";
import { motion } from "framer-motion";
import { CONTACT_INFO } from "@/constants/links";

export default function Hero() {
  const scrollToDemo = () => {
    const demoSection = document.getElementById('demo-section');
    if (demoSection) {
      demoSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center px-6">
      <div className="max-w-5xl text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-block px-4 py-1.5 mb-6 border border-blue-500/30 rounded-full bg-blue-500/10 backdrop-blur-md"
        >
          <span className="text-blue-400 text-xs font-bold tracking-widest uppercase">Especialistas en Negocio Local</span>
        </motion.div>

        <h1 className="text-5xl md:text-8xl font-black text-white mb-8 tracking-tighter leading-none text-balance">
          Más clientes. <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-cyan-400">Menos teoría.</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-slate-400 mb-12 max-w-2xl mx-auto font-light">
          No diseñamos webs bonitas. Construimos máquinas de captación de clientes para negocios que quieren dominar su zona.
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <button 
            onClick={() => window.open(CONTACT_INFO.whatsapp, '_blank')}
            className="px-10 py-5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-2xl transition-all hover:scale-105 shadow-[0_0_40px_-10px_rgba(37,99,235,0.5)] cursor-pointer"
          >
            Solicitar propuesta
          </button>
          
          <button 
            onClick={scrollToDemo}
            className="px-10 py-5 bg-white/5 hover:bg-white/10 text-white font-bold rounded-2xl border border-white/10 transition-all cursor-pointer"
          >
            Ver cómo trabajamos
          </button>
        </div>
      </div>
    </section>
  );
}