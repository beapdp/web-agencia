export default function Background() {
  return (
    <div className="fixed inset-0 -z-10 bg-dark overflow-hidden">
      {/* Luz principal arriba a la derecha */}
      <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-brand/20 rounded-full blur-[120px] animate-float" />
      
      {/* Luz secundaria abajo a la izquierda */}
      <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-brand-dark/10 rounded-full blur-[100px] animate-float" style={{ animationDelay: '-10s' }} />
      
      {/* Overlay de ruido sutil para textura */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
    </div>
  );
}