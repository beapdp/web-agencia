"use client";
import { CONTACT_INFO } from "@/constants/links";

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-dark/50 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo / Nombre */}
        <div className="text-2xl font-black tracking-tighter text-white">
          VÍA<span className="text-blue-500">LOCAL</span>
        </div>

        {/* Botón rápido */}
        <button 
          onClick={() => window.open(CONTACT_INFO.whatsapp, '_blank')}
          className="px-5 py-2.5 bg-white/5 hover:bg-white/10 text-white text-xs font-bold rounded-lg border border-white/10 transition-all cursor-pointer uppercase tracking-widest"
        >
          Contacto
        </button>
      </div>
    </nav>
  );
}