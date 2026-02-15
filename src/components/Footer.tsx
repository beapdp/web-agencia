export default function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-xl font-black tracking-tighter text-white">
          VÍA<span className="text-blue-500">LOCAL</span>
        </div>
        
        <p className="text-slate-500 text-sm">
          © {new Date().getFullYear()} — Especialistas en generación de clientes para negocios locales.
        </p>

        <div className="flex gap-6 text-slate-500 text-xs font-bold uppercase tracking-widest">
          <span className="hover:text-white transition-colors cursor-pointer text-blue-500">España</span>
        </div>
      </div>
    </footer>
  );
}